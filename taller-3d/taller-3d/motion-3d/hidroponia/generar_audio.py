#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Genera la narración en español mexicano (es-MX-JorgeNeural via edge-tts),
calcula los tiempos exactos palabra por palabra (tiempos.json) ajustados a 30.0 s,
sintetiza música instrumental moderna/suave y mezcla todo en audio_final.wav.
"""
import asyncio
import json
import math
import subprocess
import sys
import wave
from pathlib import Path

import imageio_ffmpeg
import numpy as np

CARPETA = Path(__file__).resolve().parent
FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()
DURACION_TOTAL = 30.0
SR = 44100

# Textos exactos del guion (texto_voz opcional solo si el TTS requiere ayuda de pronunciación)
ESCENAS_GUION = [
    {
        "id": 1,
        "nombre": "gancho",
        "texto": "Si quieres comenzar a cultivar lechugas en casa con hidroponía, evita estos tres errores.",
        "pausa_despues": 0.14,
    },
    {
        "id": 2,
        "nombre": "error1",
        "texto": "Primero: utilizar cualquier recipiente sin proteger las raíces de la luz, porque puede favorecer la aparición de algas.",
        "pausa_despues": 0.16,
    },
    {
        "id": 3,
        "nombre": "error2",
        "texto": "Segundo: agregar nutrientes sin respetar las cantidades recomendadas. Más fertilizante no significa más crecimiento.",
        "pausa_despues": 0.16,
    },
    {
        "id": 4,
        "nombre": "error3",
        "texto": "Tercero: olvidarte de revisar el pH del agua. Para muchas hortalizas de hoja, un rango aproximado de 5.5 a 6.5 es un buen punto de partida.",
        "pausa_despues": 0.18,
    },
    {
        "id": 5,
        "nombre": "cta",
        "texto": "La hidroponía es más sencilla cuando sabes qué hacer y en qué orden. Si quieres aprender desde cero, en mi ebook te explico cómo construir tu primer huerto hidropónico paso a paso. Encuéntralo en el enlace de mi perfil.",
        "pausa_despues": 0.0,
    },
]

VOZ = "es-MX-JorgeNeural"


async def sintetizar_escena(texto: str, ruta_mp3: Path, rate: str):
    import edge_tts

    # Intentamos obtener marcas por palabra (WordBoundary)
    com = edge_tts.Communicate(texto, VOZ, rate=rate, boundary="WordBoundary")
    palabras = []
    audio_bytes = bytearray()
    async for chunk in com.stream():
        if chunk["type"] == "audio":
            audio_bytes.extend(chunk["data"])
        elif chunk["type"] == "WordBoundary":
            # offset y duration están en unidades de 100 ns
            inicio = chunk["offset"] / 10_000_000.0
            dur = chunk["duration"] / 10_000_000.0
            palabras.append({"texto": chunk["text"], "inicio": inicio, "fin": inicio + dur})
    ruta_mp3.write_bytes(audio_bytes)
    return palabras


def mp3_a_wav_np(ruta_mp3: Path, ruta_wav: Path):
    subprocess.run(
        [FFMPEG, "-y", "-i", str(ruta_mp3), "-ac", "1", "-ar", str(SR), "-sample_fmt", "s16", str(ruta_wav)],
        check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    with wave.open(str(ruta_wav), "rb") as w:
        raw = w.readframes(w.getnframes())
    data = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0
    return data


def compactar_silencios(data: np.ndarray, umbral=0.012, max_pausa=0.13, dejar=0.065, margen_ini=0.025, margen_fin=0.04):
    """
    Recorta silencios muertos al inicio/final y acorta pausas internas largas (> max_pausa)
    hasta 'dejar' segundos con un fundido suave, estilo edición ágil de Reels/TikTok.
    Devuelve (audio_compactado, mapear_tiempo).
    """
    win = int(0.015 * SR)
    kernel = np.ones(win, dtype=np.float32) / win
    env = np.convolve(np.abs(data), kernel, mode="same")
    activo = env > umbral
    idx_act = np.where(activo)[0]
    if len(idx_act) == 0:
        return data, (lambda t: t)

    i0 = max(0, int(idx_act[0] - margen_ini * SR))
    i1 = min(len(data), int(idx_act[-1] + margen_fin * SR))
    max_s = int(max_pausa * SR)
    dejar_s = int(dejar * SR)
    fade_s = min(int(0.015 * SR), max(1, dejar_s // 2))

    # Construimos tramos [a, b) a conservar dentro de [i0, i1)
    tramos = []
    pos = i0
    while pos < i1:
        if not activo[pos]:
            fin_sil = pos
            while fin_sil < i1 and not activo[fin_sil]:
                fin_sil += 1
            if fin_sil - pos > max_s:
                mitad = dejar_s // 2
                tramos.append((pos, pos + mitad))
                tramos.append((fin_sil - (dejar_s - mitad), fin_sil))
                pos = fin_sil
                continue
            pos = fin_sil
        else:
            fin_voz = pos
            while fin_voz < i1 and activo[fin_voz]:
                fin_voz += 1
            tramos.append((pos, fin_voz))
            pos = fin_voz

    # Fusionar tramos contiguos y construir audio + tabla de mapeo de tiempos
    unidos = []
    for a, b in tramos:
        if b <= a:
            continue
        if unidos and a <= unidos[-1][1]:
            unidos[-1] = (unidos[-1][0], max(unidos[-1][1], b))
        else:
            unidos.append((a, b))

    trozos = []
    mapa = []  # (orig_ini, orig_fin, nuevo_ini)
    cursor_nuevo = 0
    for k, (a, b) in enumerate(unidos):
        seg = data[a:b].copy()
        if len(seg) > 2 * fade_s:
            if k > 0 and a > unidos[k - 1][1]:
                rampa = np.linspace(0.0, 1.0, fade_s, dtype=np.float32)
                seg[:fade_s] *= rampa
            if k < len(unidos) - 1 and unidos[k + 1][0] > b:
                rampa = np.linspace(1.0, 0.0, fade_s, dtype=np.float32)
                seg[-fade_s:] *= rampa
        trozos.append(seg)
        mapa.append((a / SR, b / SR, cursor_nuevo / SR))
        cursor_nuevo += len(seg)

    audio_out = np.concatenate(trozos) if trozos else data[i0:i1]

    def mapear_tiempo(t_orig: float) -> float:
        if not mapa:
            return max(0.0, t_orig - i0 / SR)
        for oa, ob, ni in mapa:
            if t_orig < oa:
                return ni
            if t_orig <= ob:
                return ni + (t_orig - oa)
        la, lb, lni = mapa[-1]
        return lni + (lb - la)

    return audio_out, mapear_tiempo


def aplicar_atempo(data: np.ndarray, factor: float, tmp_dir: Path, nombre: str) -> np.ndarray:
    """Ajusta velocidad preservando el tono mediante filtro atempo de ffmpeg."""
    if abs(factor - 1.0) < 0.005:
        return data
    in_wav = tmp_dir / f"{nombre}_in.wav"
    out_wav = tmp_dir / f"{nombre}_out.wav"
    s16 = np.clip(data * 32767.0, -32767, 32767).astype(np.int16)
    with wave.open(str(in_wav), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(s16.tobytes())
    subprocess.run(
        [FFMPEG, "-y", "-i", str(in_wav), "-filter:a", f"atempo={factor:.5f}",
         "-ac", "1", "-ar", str(SR), "-sample_fmt", "s16", str(out_wav)],
        check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    with wave.open(str(out_wav), "rb") as w:
        raw = w.readframes(w.getnframes())
    return np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0


async def generar_voz(tmp_dir: Path):
    # Ritmos naturales y cálidos; compactamos pausas internas muertas para ritmo ágil de Reels
    candidatos = ["+20%", "+26%", "+32%"]
    inicio_global_base = 0.08
    objetivo_fin = 29.35
    pausas_escena = [0.09, 0.11, 0.11, 0.13, 0.0]

    mejor = None
    for rate in candidatos:
        print(f"· Probando voz {VOZ} con ritmo {rate} (pausas compactadas)…", flush=True)
        segmentos = []
        t_cursor = inicio_global_base
        for i, esc in enumerate(ESCENAS_GUION):
            mp3 = tmp_dir / f"esc{esc['id']}.mp3"
            wav = tmp_dir / f"esc{esc['id']}.wav"
            palabras = await sintetizar_escena(esc["texto"], mp3, rate)
            audio = mp3_a_wav_np(mp3, wav)
            audio_rec, mapear = compactar_silencios(audio)
            pals_map = [
                {"texto": p["texto"], "inicio": mapear(p["inicio"]), "fin": max(mapear(p["inicio"]) + 0.04, mapear(p["fin"]))}
                for p in palabras
            ]
            dur = len(audio_rec) / SR
            segmentos.append({
                "esc": esc,
                "audio": audio_rec,
                "inicio_voz": t_cursor,
                "fin_voz": t_cursor + dur,
                "dur": dur,
                "palabras_map": pals_map,
                "pausa_despues": pausas_escena[i],
            })
            t_cursor += dur + pausas_escena[i]

        fin_total = segmentos[-1]["fin_voz"]
        print(f"  → Duración compactada: {fin_total:.2f} s", flush=True)
        mejor = (rate, segmentos, fin_total)
        if fin_total <= objetivo_fin + 0.2:
            break

    rate, segmentos, fin_total = mejor
    if fin_total > objetivo_fin:
        total_pausas = sum(s["pausa_despues"] for s in segmentos)
        total_voz = sum(s["dur"] for s in segmentos)
        disponible = objetivo_fin - inicio_global_base - total_pausas
        factor = total_voz / max(1.0, disponible)
        print(f"· Aplicando ajuste fino de tempo pitch-preserving (atempo={factor:.3f}) para encajar exacto en {objetivo_fin:.2f} s…", flush=True)
        t_cursor = inicio_global_base
        for s in segmentos:
            s["audio"] = aplicar_atempo(s["audio"], factor, tmp_dir, f"esc{s['esc']['id']}")
            s["dur"] = len(s["audio"]) / SR
            s["inicio_voz"] = t_cursor
            s["fin_voz"] = t_cursor + s["dur"]
            s["palabras_map"] = [
                {"texto": p["texto"], "inicio": p["inicio"] / factor, "fin": p["fin"] / factor}
                for p in s["palabras_map"]
            ]
            t_cursor += s["dur"] + s["pausa_despues"]
        print(f"  → Duración final exacta de voz: {segmentos[-1]['fin_voz']:.2f} s", flush=True)
    return rate, segmentos


def construir_musica(duracion: float, sr: int, envolvente_voz: np.ndarray) -> np.ndarray:
    """
    Música instrumental moderna, cálida y motivadora (96 BPM, progresión Fmaj7–Dm7–BbMaj7–C6)
    sintetizada en estereo con acordes suaves tipo Rhodes, arpegio delicado, bajo cálido y pulso ligero.
    """
    n = int(round(duracion * sr))
    t = np.arange(n, dtype=np.float32) / sr
    rng = np.random.default_rng(42)

    # Frecuencias de acordes (Hz)
    acordes = [
        [174.61, 220.00, 261.63, 329.63],  # Fmaj7
        [146.83, 220.00, 261.63, 349.23],  # Dm7
        [116.54, 174.61, 233.08, 293.66],  # Bbmaj7
        [130.81, 196.00, 220.00, 261.63],  # C6
    ]
    bajos = [87.31, 73.42, 58.27, 65.41]
    notas_arp = [
        [349.23, 440.00, 523.25, 659.25],
        [293.66, 349.23, 440.00, 523.25],
        [233.08, 293.66, 349.23, 440.00],
        [261.63, 329.63, 392.00, 440.00],
    ]

    bpm = 96.0
    beat = 60.0 / bpm
    compas = beat * 4.0  # 2.5 s

    izq = np.zeros(n, dtype=np.float32)
    der = np.zeros(n, dtype=np.float32)

    num_compases = int(math.ceil(duracion / compas))
    for c in range(num_compases):
        t0 = c * compas
        idx_c = c % len(acordes)
        acorde = acordes[idx_c]
        i0 = int(t0 * sr)
        i1 = min(n, int((t0 + compas + 0.6) * sr))
        if i0 >= n:
            break
        lt = (np.arange(i1 - i0, dtype=np.float32)) / sr
        env_pad = np.minimum(lt / 0.14, 1.0) * np.exp(-lt * 0.72)

        # Pad cálido tipo Rhodes suave
        for j, freq in enumerate(acorde):
            pan = 0.25 + 0.5 * (j / max(1, len(acorde) - 1))
            onda = (
                0.65 * np.sin(2 * np.pi * freq * lt)
                + 0.22 * np.sin(2 * np.pi * freq * 2.0 * lt) * np.exp(-lt * 1.4)
                + 0.08 * np.sin(2 * np.pi * freq * 3.0 * lt) * np.exp(-lt * 2.5)
            )
            # Ligera modulación estéreo cálida
            trem = 1.0 + 0.06 * np.sin(2 * np.pi * 3.2 * lt + j * 0.8)
            sig = onda * env_pad * trem * 0.075
            izq[i0:i1] += sig * (1.0 - pan * 0.5)
            der[i0:i1] += sig * (0.5 + pan * 0.5)

        # Bajo profundo suave
        fb = bajos[idx_c]
        env_b = np.minimum(lt / 0.04, 1.0) * np.exp(-lt * 1.05)
        bajo = (np.sin(2 * np.pi * fb * lt) + 0.25 * np.sin(2 * np.pi * fb * 2 * lt)) * env_b * 0.14
        izq[i0:i1] += bajo
        der[i0:i1] += bajo

        # Arpegio moderno en corcheas
        arp = notas_arp[idx_c]
        paso = beat / 2.0
        for s in range(8):
            ta = t0 + s * paso
            ia0 = int(ta * sr)
            ia1 = min(n, int((ta + 0.75) * sr))
            if ia0 >= n:
                break
            at = np.arange(ia1 - ia0, dtype=np.float32) / sr
            f = arp[(s * 1 + (1 if s >= 4 else 0)) % len(arp)] * (2.0 if s in (3, 7) else 1.0)
            env_a = np.minimum(at / 0.012, 1.0) * np.exp(-at * 5.2)
            # Más energía sutil en el hook y en el cierre (compases 0-1 y >=8)
            vel = 0.055 if s % 2 == 0 else 0.036
            pluck = (np.sin(2 * np.pi * f * at) + 0.2 * np.sin(2 * np.pi * f * 2 * at) * np.exp(-at * 8.0)) * env_a * vel
            pan_a = 0.35 if s % 2 == 0 else 0.65
            izq[ia0:ia1] += pluck * (1.0 - pan_a)
            der[ia0:ia1] += pluck * pan_a

        # Pulso sutil de bombo suave (sin saturar, moderno y orgánico) y shaker
        for b in range(4):
            tb = t0 + b * beat
            ib0 = int(tb * sr)
            ib1 = min(n, int((tb + 0.22) * sr))
            if ib0 >= n:
                break
            bt = np.arange(ib1 - ib0, dtype=np.float32) / sr
            if b in (0, 2):
                f_k = 105.0 * np.exp(-bt * 24.0) + 48.0
                kick = np.sin(2 * np.pi * np.cumsum(f_k) / sr) * np.exp(-bt * 16.0) * 0.095
                izq[ib0:ib1] += kick
                der[ib0:ib1] += kick
            # Shaker sutil en contratiempos
            ts = tb + beat * 0.5
            is0 = int(ts * sr)
            is1 = min(n, int((ts + 0.065) * sr))
            if is0 < n:
                st = np.arange(is1 - is0, dtype=np.float32) / sr
                ruido = rng.normal(0, 1, size=is1 - is0).astype(np.float32)
                # filtro pasa-altos simple
                hp = np.diff(ruido, prepend=0.0)
                shaker = hp * np.exp(-st * 65.0) * 0.018
                izq[is0:is1] += shaker * 0.7
                der[is0:is1] += shaker * 1.1

    # Envolvente maestra de la música (fade in rápido, fade out suave al final)
    fade_in = np.minimum(t / 0.35, 1.0)
    fade_out = np.clip((duracion - t) / 1.3, 0.0, 1.0) ** 1.4
    env_master = fade_in * fade_out

    # Ducking suave según presencia de voz (voz arriba, música cálida debajo)
    duck = 1.0 - 0.52 * envolvente_voz
    izq *= env_master * duck
    der *= env_master * duck

    # Pequeña calidez estéreo y limitador suave
    estereo = np.stack([izq, der], axis=1)
    pico = float(np.max(np.abs(estereo))) + 1e-6
    estereo = estereo / max(1.0, pico / 0.75)
    return estereo


def guardar_wav_estereo(ruta: Path, data: np.ndarray):
    s16 = np.clip(data * 32767.0, -32767, 32767).astype(np.int16)
    with wave.open(str(ruta), "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(s16.tobytes())


async def main():
    tmp_dir = CARPETA / ".tmp_audio"
    tmp_dir.mkdir(parents=True, exist_ok=True)

    rate, segmentos = await generar_voz(tmp_dir)

    n = int(round(DURACION_TOTAL * SR))
    pista_voz = np.zeros(n, dtype=np.float32)

    escenas_out = []
    palabras_out = []

    for i, seg in enumerate(segmentos):
        esc = seg["esc"]
        i0 = int(round(seg["inicio_voz"] * SR))
        a = seg["audio"]
        i1 = min(n, i0 + len(a))
        pista_voz[i0:i1] += a[:i1 - i0]

        # Corte visual: escena 1 empieza en 0; cada siguiente justo antes de hablar
        corte_ini = 0.0 if i == 0 else max(0.0, seg["inicio_voz"] - 0.08)
        corte_fin = DURACION_TOTAL if i == len(segmentos) - 1 else max(0.0, segmentos[i + 1]["inicio_voz"] - 0.08)

        escenas_out.append({
            "id": esc["id"],
            "nombre": esc["nombre"],
            "inicio": round(corte_ini, 3),
            "fin": round(corte_fin, 3),
            "inicio_voz": round(seg["inicio_voz"], 3),
            "fin_voz": round(seg["fin_voz"], 3),
            "texto": esc["texto"],
        })

        for p in seg["palabras_map"]:
            pi = seg["inicio_voz"] + max(0.0, p["inicio"])
            pf = seg["inicio_voz"] + max(0.0, p["fin"])
            if pf > pi:
                palabras_out.append({
                    "texto": p["texto"],
                    "inicio": round(pi, 3),
                    "fin": round(min(DURACION_TOTAL, pf), 3),
                    "escena": esc["id"],
                })

    # Si por alguna razón edge-tts no mandó WordBoundary, fallback proporcional por longitud
    if not palabras_out:
        print("AVISO: edge-tts no devolvió WordBoundary; calculando tiempos proporcionales.", flush=True)
        for seg in segmentos:
            tokens = seg["esc"]["texto"].split()
            pesos = [max(2, len(tok)) for tok in tokens]
            total = sum(pesos)
            tc = seg["inicio_voz"]
            for tok, peso in zip(tokens, pesos):
                d = seg["dur"] * (peso / total)
                palabras_out.append({
                    "texto": tok,
                    "inicio": round(tc, 3),
                    "fin": round(tc + d, 3),
                    "escena": seg["esc"]["id"],
                })
                tc += d

    # Normalización limpia de la voz (clara y presente)
    pico_v = float(np.max(np.abs(pista_voz))) + 1e-6
    pista_voz = (pista_voz / pico_v) * 0.86

    # Envolvente de actividad vocal suavizada para hacer ducking a la música
    ventana = int(0.18 * SR)
    energia = np.abs(pista_voz)
    kernel = np.ones(ventana, dtype=np.float32) / ventana
    env_voz = np.convolve(energia, kernel, mode="same")
    env_voz = np.clip(env_voz * 8.0, 0.0, 1.0)

    print("· Sintetizando música instrumental suave…", flush=True)
    musica = construir_musica(DURACION_TOTAL, SR, env_voz) * 0.42

    mezcla = musica.copy()
    mezcla[:, 0] += pista_voz
    mezcla[:, 1] += pista_voz

    # Limitador suave para evitar clipping
    pico_m = float(np.max(np.abs(mezcla))) + 1e-6
    if pico_m > 0.94:
        mezcla = np.tanh(mezcla / 0.94) * 0.94

    ruta_wav = CARPETA / "audio_final.wav"
    guardar_wav_estereo(ruta_wav, mezcla)

    ruta_json = CARPETA / "tiempos.json"
    ruta_json.write_text(json.dumps({
        "duracion": DURACION_TOTAL,
        "voz": VOZ,
        "rate": rate,
        "escenas": escenas_out,
        "palabras": palabras_out,
    }, ensure_ascii=False, indent=2), encoding="utf-8")

    print(f"OK audio listo: {ruta_wav}")
    print(f"OK tiempos: {ruta_json} ({len(palabras_out)} palabras, ritmo {rate})")
    for e in escenas_out:
        print(f"  Escena {e['id']} ({e['nombre']}): {e['inicio']:.2f}s → {e['fin']:.2f}s (voz {e['inicio_voz']:.2f}–{e['fin_voz']:.2f}s)")


if __name__ == "__main__":
    asyncio.run(main())
