// Hidroponía doméstica · 30 s · vertical 9:16 (1080×1920)
// 5 escenas educativas + mockup 3D de ebook «Tu primer huerto hidropónico»
// Tiempos sincronizados exactamente con tiempos.json (es-MX-JorgeNeural, +20%)

export const ajustes = {
  duracion: 30.0,
  formato: '9:16',
  fps: 30,
  post: {
    tonemap: 'aces',
    exposicion: 1.06,
    bloom: { fuerza: 0.34, radio: 0.5, umbral: 1.45 },
    ao: { fuerza: 0.95, radio: 0.28 },
    movimiento: { muestras: 2, obturador: 0.4 },
    grano: 0.028,
    vineta: 0.36,
    aberracion: 0.45,
    grado: { contraste: 1.05, saturacion: 1.08, sombras: '#0d261b', luces: '#ffe3bd', mezcla: 0.14 },
  },
};

// ---- Tiempos exactos desde tiempos.json ----
const ESCENAS = [
  { id: 1, ini: 0.0,   fin: 3.682 }, // gancho
  { id: 2, ini: 3.682, fin: 8.527 }, // error 1: luz / algas
  { id: 3, ini: 8.527, fin: 13.433 }, // error 2: exceso nutrientes
  { id: 4, ini: 13.433, fin: 20.299 }, // error 3: pH
  { id: 5, ini: 20.299, fin: 30.0 }, // huerto + ebook (corte a ebook en 24.10)
];
const CORTE_EBOOK = 24.10;

// [texto, inicio, fin, escena]
const PALABRAS = [
  ['Si',0.08,0.179,1],['quieres',0.189,0.398,1],['comenzar',0.408,0.764,1],['a',0.775,0.816,1],
  ['cultivar',0.827,1.141,1],['lechugas',1.151,1.525,1],['en',1.535,1.639,1],['casa',1.65,1.84,1],
  ['con',1.851,1.939,1],['hidroponía',1.95,2.472,1],['evita',2.529,2.8,1],['estos',2.811,3.063,1],
  ['tres',3.073,3.251,1],['errores',3.262,3.672,1],
  ['Primero:',3.762,4.089,2],['utilizar',4.157,4.547,2],['cualquier',4.557,4.78,2],['recipiente',4.79,5.217,2],
  ['sin',5.227,5.383,2],['proteger',5.394,5.727,2],['las',5.738,5.883,2],['raíces',5.894,6.248,2],
  ['de',6.258,6.321,2],['la',6.331,6.394,2],['luz',6.404,6.675,2],['porque',6.727,6.894,2],
  ['puede',6.904,7.054,2],['favorecer',7.064,7.551,2],['la',7.561,7.634,2],['aparición',7.644,8.016,2],
  ['de',8.027,8.12,2],['algas',8.131,8.497,2],
  ['Segundo:',8.607,8.998,3],['agregar',9.047,9.384,3],['nutrientes',9.395,9.758,3],['sin',9.769,9.915,3],
  ['respetar',9.925,10.22,3],['las',10.231,10.366,3],['cantidades',10.377,10.844,3],['recomendadas',10.854,11.448,3],
  ['Más',11.451,11.63,3],['fertilizante',11.64,12.142,3],['no',12.153,12.288,3],['significa',12.298,12.687,3],
  ['más',12.697,12.906,3],['crecimiento',12.916,13.403,3],
  ['Tercero:',13.513,13.902,4],['olvidarte',13.948,14.354,4],['de',14.364,14.458,4],['revisar',14.468,14.843,4],
  ['el',14.854,14.968,4],['pH',14.979,15.203,4],['del',15.214,15.349,4],['agua',15.359,15.574,4],
  ['Para',15.59,15.712,4],['muchas',15.722,15.99,4],['hortalizas',16.001,16.421,4],['de',16.431,16.504,4],
  ['hoja',16.514,16.785,4],['un',16.861,16.945,4],['rango',16.955,17.163,4],['aproximado',17.174,17.617,4],
  ['de',17.628,17.711,4],['5.5 a 6.5',17.722,19.227,4],['es',19.237,19.352,4],['un',19.362,19.466,4],
  ['buen',19.477,19.664,4],['punto',19.675,19.835,4],['de',19.846,19.929,4],['partida',19.94,20.249,4],
  ['La',20.379,20.428,5],['hidroponía',20.439,20.881,5],['es',20.891,21.006,5],['más',21.016,21.13,5],
  ['sencilla',21.141,21.568,5],['cuando',21.578,21.748,5],['sabes',21.758,22.06,5],['qué',22.071,22.126,5],
  ['hacer',22.137,22.397,5],['y',22.407,22.501,5],['en',22.512,22.605,5],['qué',22.616,22.7,5],
  ['orden',22.711,22.989,5],['Si',22.989,23.116,5],['quieres',23.127,23.343,5],['aprender',23.353,23.674,5],
  ['desde',23.684,23.866,5],['cero',23.877,24.179,5],['en',24.251,24.33,5],['mi',24.34,24.455,5],
  ['ebook',24.465,24.674,5],['te',24.674,24.714,5],['explico',24.681,24.961,5],['cómo',24.971,25.121,5],
  ['construir',25.132,25.529,5],['tu',25.54,25.58,5],['primer',25.58,25.823,5],['huerto',25.833,25.999,5],
  ['hidropónico',25.999,26.416,5],['paso',26.426,26.629,5],['a',26.64,26.68,5],['paso',26.681,26.959,5],
  ['Encuéntralo',26.959,27.403,5],['en',27.413,27.486,5],['el',27.496,27.59,5],['enlace',27.601,27.955,5],
  ['de',27.965,28.048,5],['mi',28.059,28.153,5],['perfil',28.163,28.444,5],
];

// Grupos cortos y dinámicos de subtítulos (2–3 palabras por golpe visual)
const CORTES_FRASE = new Set(['Primero:', 'Segundo:', 'Tercero:', 'Más', 'Para', 'Si', 'Encuéntralo']);
const BLOQUES = [];
{
  let i = 0;
  while (i < PALABRAS.length) {
    const esc = PALABRAS[i][3];
    const bloque = [];
    let len = 0;
    while (i < PALABRAS.length && PALABRAS[i][3] === esc) {
      const w = PALABRAS[i];
      if (bloque.length > 0) {
        const gap = w[1] - bloque[bloque.length - 1][2];
        if (bloque.length >= 3 || len + w[0].length > 18 || gap > 0.14 || CORTES_FRASE.has(w[0])) break;
        if (w[0].includes('5.5') || bloque[bloque.length - 1][0].includes('5.5')) break;
      }
      bloque.push(w);
      len += w[0].length + 1;
      i++;
      if (w[0].endsWith(':') || w[0].endsWith('.')) break;
    }
    BLOQUES.push({
      escena: esc,
      ini: bloque[0][1],
      fin: bloque[bloque.length - 1][2],
      palabras: bloque,
    });
  }
}

const CLAVES_VERDES = new Set([
  'lechugas', 'hidroponía', 'tres', 'errores', 'raíces', 'luz', 'algas',
  'nutrientes', 'fertilizante', 'crecimiento', 'ph', 'agua', '5.5', '6.5',
  'hortalizas', 'hoja', 'ebook', 'cero', 'huerto', 'hidropónico', 'paso',
  'enlace', 'perfil', 'sencilla', 'orden',
]);

function esClave(texto) {
  const limpio = texto.toLowerCase().replace(/[.,:;!?]/g, '');
  if (CLAVES_VERDES.has(limpio)) return true;
  if (limpio.includes('5.5') || limpio.includes('6.5')) return true;
  return false;
}

export function crear(THREE, ctx) {
  const { escena } = ctx;
  const rnd = ctx.azar(2026);

  // ---- Paleta cerrada: verde natural, blanco cerámico y tonos tierra ----
  const VERDE_CLARO = '#7bf07e';
  const VERDE_HOJA = '#4db342';
  const VERDE_OSCURO = '#1b472d';
  const BLANCO = '#f4f1e9';
  const TIERRA = '#9e623f';
  const MADERA_CLARA = '#9e744e';
  const CARBON = '#222624';
  const ALGA = '#5f8d29';

  ctx.fondo({ tipo: 'radial', centro: '#1e422e', medio: '#11251a', borde: '#060d09', y: 0.44, radio: 0.92 });
  ctx.niebla('#0b1711', 9.5, 22);
  ctx.entornoEstudio({
    fondo: '#173324',
    suelo: '#120e0b',
    intensidad: 1.0,
    paneles: [
      { pos: [-5, 5, 5], tam: [3.2, 6.5], color: '#fff3df', fuerza: 2.5 },
      { pos: [6, 3.5, 3], tam: [1.1, 8], color: '#ffffff', fuerza: 2.8 },
      { pos: [-5, 2.5, -5], tam: [1.5, 6], color: '#ffd1a0', fuerza: 2.2 },
      { pos: [5, 2.5, -5], tam: [1.4, 7], color: '#8af0b8', fuerza: 2.6 },
      { pos: [0, 8, 1], tam: [6, 6], color: '#eef7ef', fuerza: 1.2 },
    ],
  });
  ctx.luces.producto({
    centro: [0, 1.35, 0],
    direccion: [-3.5, 6.5, 5.0],
    fuerzaClave: 3.3,
    fuerzaSombra: 1.5,
    area: 4.5,
    recortes: ['#ffc688', '#79f2b4'],
    fuerzaRecorte: 10.5,
    fuerzaTope: 1.3,
    ambiente: 0.36,
    cielo: '#e7f5ea',
    tierra: '#3a2b1d',
  });

  // Materiales reutilizables de estudio
  const maderaMat = ctx.superficie('madera', { color: MADERA_CLARA, oscuro: '#5a3d24', vetas: 14, repetir: [2.2, 1.4], rugosidad: 0.62 });
  const ceramicaMat = ctx.mat.ceramica(BLANCO, { roughness: 0.24, clearcoat: 0.7 });
  const carbonMat = ctx.mat.plastico(CARBON, { roughness: 0.45 });
  const tierraMat = ctx.superficie('ruido', { color: TIERRA, escala: 18, fuerza: 0.14, rugosidad: 0.85, relieve: 1.5 });
  const arcillaMat = ctx.superficie('ruido', { color: '#9c5234', escala: 22, fuerza: 0.16, rugosidad: 0.88, relieve: 2.0 });
  const raizMat = ctx.mat.mate('#ece4d0', { roughness: 0.78 });
  const raizAlgaMat = ctx.mat.mate('#899e57', { roughness: 0.82 });

  // Vidrio y agua transparentes limpios (sin transmission ni pow() Fresnel que causan NaN en bloom Intel UHD)
  const vidrioMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#e4faf2'),
    roughness: 0.06,
    metalness: 0.12,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    transparent: true,
    opacity: 0.24,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  const aguaMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#7ee6cc'),
    roughness: 0.05,
    metalness: 0.06,
    clearcoat: 1.0,
    transparent: true,
    opacity: 0.46,
    depthWrite: false,
  });

  const aguaAlgaMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#6ca82a'),
    roughness: 0.16,
    metalness: 0.02,
    clearcoat: 0.65,
    transparent: true,
    opacity: 0.62,
    depthWrite: false,
  });

  // Textura orgánica de hoja de lechuga con venas y gradiente
  function crearTexturaHoja(tinte = '#59ba47', borde = '#8be463') {
    return ctx.textura2d(512, 512, (g, w, h) => {
      const grad = g.createLinearGradient(0, h, 0, 0);
      grad.addColorStop(0.0, '#d8f0b8');
      grad.addColorStop(0.22, '#91d66b');
      grad.addColorStop(0.62, tinte);
      grad.addColorStop(1.0, borde);
      g.fillStyle = grad;
      g.fillRect(0, 0, w, h);

      // Nervio central cremoso
      g.strokeStyle = 'rgba(232, 246, 200, 0.72)';
      g.lineWidth = 14;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(w / 2, h);
      g.quadraticCurveTo(w / 2 + 8, h * 0.5, w / 2, h * 0.1);
      g.stroke();

      // Venas laterales finas
      g.lineWidth = 4;
      g.strokeStyle = 'rgba(220, 244, 184, 0.38)';
      for (let i = 1; i <= 7; i++) {
        const yy = h * (0.88 - i * 0.1);
        g.beginPath();
        g.moveTo(w / 2, yy);
        g.quadraticCurveTo(w * 0.28, yy - 24, w * 0.08, yy - 62);
        g.stroke();
        g.beginPath();
        g.moveTo(w / 2, yy);
        g.quadraticCurveTo(w * 0.72, yy - 24, w * 0.92, yy - 62);
        g.stroke();
      }
      // Micro moteado natural
      const r = ctx.azar(77);
      for (let k = 0; k < 500; k++) {
        g.fillStyle = r() > 0.5 ? 'rgba(255,255,255,0.045)' : 'rgba(18,52,18,0.05)';
        g.beginPath();
        g.arc(r() * w, r() * h, 1 + r() * 4, 0, Math.PI * 2);
        g.fill();
      }
    });
  }

  const hojaMats = [
    new THREE.MeshPhysicalMaterial({ map: crearTexturaHoja('#449d3a', '#74d154'), roughness: 0.42, clearcoat: 0.22, side: THREE.DoubleSide }),
    new THREE.MeshPhysicalMaterial({ map: crearTexturaHoja('#56b846', '#94e66f'), roughness: 0.38, clearcoat: 0.26, side: THREE.DoubleSide }),
    new THREE.MeshPhysicalMaterial({ map: crearTexturaHoja('#6ed052', '#b0f27d'), roughness: 0.35, clearcoat: 0.28, side: THREE.DoubleSide }),
  ];

  // Geometría de hoja de lechuga curvada y rizada (butterhead/romaine)
  function geoHojaLechuga(ancho = 0.42, largo = 0.72, rizo = 0.06, curva = 0.48) {
    const g = new THREE.PlaneGeometry(ancho, largo, 12, 16);
    g.translate(0, largo / 2, 0);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x0 = p.getX(i);
      const y0 = Math.max(0, p.getY(i));
      const v = Math.max(0, Math.min(1, y0 / largo)); // 0 base -> 1 punta (clamp evita NaN en Math.pow)
      const u = x0 / (ancho / 2); // -1 -> 1
      // Silueta ancha arriba, estrecha en la base
      const perfil = 0.22 + 0.92 * Math.sin(Math.pow(v, 0.72) * Math.PI * 0.92);
      const x = x0 * perfil;
      // Cuenco longitudinal + onda rizada en los bordes
      const cuenco = (u * u) * 0.095 * Math.sin(v * Math.PI);
      const onda = Math.sin(v * Math.PI * 4.5 + u * 2.2) * rizo * Math.abs(u) * Math.pow(v, 0.8);
      const arco = -Math.pow(v, 1.85) * curva;
      p.setXYZ(i, x, y0 * (0.94 + 0.06 * Math.cos(u)), cuenco + onda + arco);
    }
    g.computeVertexNormals();
    return g;
  }

  const gHojaInt = geoHojaLechuga(0.28, 0.44, 0.032, 0.08);
  const gHojaMed = geoHojaLechuga(0.42, 0.64, 0.052, 0.24);
  const gHojaExt = geoHojaLechuga(0.52, 0.8, 0.072, 0.42);

  function crearLechuga(escala = 1, semilla = 10) {
    const r = ctx.azar(semilla);
    const grp = new THREE.Group();
    // Corazón compacto
    const anillos = [
      { n: 5, geo: gHojaInt, mat: hojaMats[2], inc: 0.24, y: 0.02, radio: 0.03 },
      { n: 8, geo: gHojaMed, mat: hojaMats[1], inc: 0.56, y: 0.015, radio: 0.065 },
      { n: 10, geo: gHojaMed, mat: hojaMats[1], inc: 0.82, y: 0.0, radio: 0.09 },
      { n: 12, geo: gHojaExt, mat: hojaMats[0], inc: 1.08, y: -0.02, radio: 0.115 },
    ];
    anillos.forEach((a, idx) => {
      for (let i = 0; i < a.n; i++) {
        const ang = (i / a.n) * Math.PI * 2 + idx * 0.55 + (r() - 0.5) * 0.22;
        const m = new THREE.Mesh(a.geo, a.mat);
        m.castShadow = true;
        m.receiveShadow = true;
        m.rotation.order = 'YXZ';
        m.rotation.y = ang;
        m.rotation.x = -(a.inc + (r() - 0.5) * 0.16);
        m.position.set(Math.sin(ang) * a.radio, a.y, Math.cos(ang) * a.radio);
        const s = 0.88 + r() * 0.24;
        m.scale.setScalar(s);
        grp.add(m);
      }
    });
    // Gotitas de rocío frescas sobre hojas superiores (brillantes sin transmission para evitar artefactos GPU)
    const gotaMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#eafff8'),
      roughness: 0.04,
      metalness: 0.1,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.82,
    });
    for (let k = 0; k < 10; k++) {
      const ang = r() * Math.PI * 2;
      const rad = 0.16 + r() * 0.34;
      const gota = ctx.esfera(0.016 + r() * 0.014, gotaMat, 12);
      gota.position.set(Math.cos(ang) * rad, 0.28 + r() * 0.24, Math.sin(ang) * rad);
      gota.castShadow = false;
      grp.add(gota);
    }
    grp.scale.setScalar(escala);
    return grp;
  }

  function crearRaices(cantidad = 18, largo = 0.9, mat = raizMat, semilla = 31) {
    const r = ctx.azar(semilla);
    const grp = new THREE.Group();
    for (let i = 0; i < cantidad; i++) {
      const ang = (i / cantidad) * Math.PI * 2 + r() * 0.35;
      const rad0 = 0.04 + r() * 0.22;
      const L = largo * (0.55 + r() * 0.55);
      const pts = [];
      for (let s = 0; s <= 5; s++) {
        const u = s / 5;
        const drift = (r() - 0.5) * 0.16 * u;
        pts.push([
          Math.cos(ang) * (rad0 + drift * 0.8 + Math.sin(u * 4 + i) * 0.045),
          -u * L,
          Math.sin(ang) * (rad0 + drift * 0.8 + Math.cos(u * 4 + i) * 0.045),
        ]);
      }
      grp.add(ctx.tubo(pts, 0.011 + r() * 0.008, mat, 14));
    }
    return grp;
  }

  function crearArcillaExpandida(radio = 0.28, y = 0, semilla = 5) {
    const r = ctx.azar(semilla);
    return ctx.instancias(new THREE.SphereGeometry(0.055, 10, 10), arcillaMat, 26, (i, o) => {
      const a = r() * Math.PI * 2;
      const d = Math.sqrt(r()) * radio;
      o.pos = [Math.cos(a) * d, y + (r() - 0.3) * 0.035, Math.sin(a) * d];
      o.esc = [0.85 + r() * 0.5, 0.72 + r() * 0.35, 0.85 + r() * 0.45];
      o.rot = [r() * 3, r() * 3, r() * 3];
    });
  }

  // Suelo/mesa de estudio de madera compartida (Escenas 1–5A) + suelo espejo oscuro (Escena 5B)
  const mesa = ctx.caja(18, 0.22, 12, maderaMat, 0.04);
  mesa.position.set(0, -0.11, 0);
  mesa.receiveShadow = true;
  escena.add(mesa);

  // OJO: ctx.sueloEspejo ya se añade solo a escena y devuelve { reflector, capa }
  const sueloEbook = ctx.sueloEspejo({ color: '#0d1f16', reflejo: 0.26, rugosidad: 0.56, tam: 40, y: 0 });
  const setSueloEbook = (on) => {
    if (sueloEbook.reflector) sueloEbook.reflector.visible = on;
    if (sueloEbook.capa) sueloEbook.capa.visible = on;
    if (sueloEbook.malla) sueloEbook.malla.visible = on;
  };
  setSueloEbook(false);

  // Motas bokeh de ambiente en el fondo (siempre presentes)
  const motas = ctx.particulas({
    tipo: 'motas',
    cantidad: 42,
    centro: [0, 2.2, -3.2],
    zona: [7.5, 6.2, 3.0],
    tam: 0.055,
    colores: ['#a6f59e', '#ffe0a8', '#ffffff'],
    intensidad: 2.3,
    semilla: 11,
  });
  escena.add(motas);

  // Grupos por escena
  const g1 = new THREE.Group();
  const g2 = new THREE.Group();
  const g3 = new THREE.Group();
  const g4 = new THREE.Group();
  const g5a = new THREE.Group();
  const g5b = new THREE.Group();
  [g1, g2, g3, g4, g5a, g5b].forEach(g => escena.add(g));

  // =========================================================================
  //  ESCENA 1 (0.00–3.68 s) · GANCHO: Lechuga hidropónica exuberante + tanque
  // =========================================================================
  {
    const baseTanque = ctx.caja(1.9, 1.05, 1.45, ceramicaMat, 0.08);
    baseTanque.position.set(0, 0.525, 0);
    g1.add(baseTanque);
    ctx.sombraContacto(baseTanque, { radio: 1.5, opacidad: 0.45, y: 0.01 });

    // Ventana frontal transparente del tanque (marco de 4 tiras sin tapar las raíces)
    const fondoVentana = ctx.caja(1.52, 0.72, 0.06, ctx.mat.mate('#143528'), 0.02);
    fondoVentana.position.set(0, 0.46, 0.72);
    g1.add(fondoVentana);
    const aguaVentana = ctx.caja(1.50, 0.68, 0.16, aguaMat, 0.02);
    aguaVentana.position.set(0, 0.46, 0.80);
    aguaVentana.renderOrder = 2;
    g1.add(aguaVentana);
    // Raíces sanas perladas visibles claramente dentro del visor
    const raices1 = crearRaices(20, 0.62, raizMat, 12);
    raices1.position.set(0, 0.80, 0.79);
    g1.add(raices1);
    // Marco fino del visor (4 tiras)
    const tiraH = ctx.caja(1.66, 0.07, 0.07, carbonMat, 0.02);
    const tSup = tiraH.clone(); tSup.position.set(0, 0.84, 0.88); g1.add(tSup);
    const tInf = tiraH.clone(); tInf.position.set(0, 0.08, 0.88); g1.add(tInf);
    const tiraV = ctx.caja(0.07, 0.82, 0.07, carbonMat, 0.02);
    const tIzq = tiraV.clone(); tIzq.position.set(-0.79, 0.46, 0.88); g1.add(tIzq);
    const tDer = tiraV.clone(); tDer.position.set(0.79, 0.46, 0.88); g1.add(tDer);
    const vidrioVentana = ctx.caja(1.52, 0.72, 0.02, vidrioMat, 0.01);
    vidrioVentana.position.set(0, 0.46, 0.90);
    vidrioVentana.renderOrder = 3;
    g1.add(vidrioVentana);

    // Burbujas suaves subiendo por el agua
    const burbujas1 = ctx.particulas({
      tipo: 'burbujas',
      cantidad: 22,
      centro: [0, 0.46, 0.82],
      zona: [1.3, 0.6, 0.1],
      tam: 0.028,
      velocidad: 0.45,
      semilla: 3,
    });
    g1.add(burbujas1);
    g1.userData.burbujas = burbujas1;

    // Tapa madera/tierra y maceta de rejilla negra con bolitas de arcilla
    const tapa = ctx.caja(2.02, 0.09, 1.56, ctx.mat.plastico('#eae5da', { roughness: 0.35 }), 0.04);
    tapa.position.set(0, 1.09, 0);
    g1.add(tapa);

    const canasta = ctx.torno([[0.32, 0], [0.42, 0.16], [0.49, 0.2], [0.49, 0.24], [0.39, 0.24], [0.3, 0.02]], carbonMat, 36);
    canasta.position.set(0, 1.04, 0);
    g1.add(canasta);
    g1.add(crearArcillaExpandida(0.32, 1.24, 15));

    // Lechuga protagonista exuberante
    const lechuga1 = crearLechuga(1.42, 101);
    lechuga1.position.set(0, 1.26, 0);
    g1.add(lechuga1);
    g1.userData.lechuga = lechuga1;

    // Detalle de entorno: pequeña maceta terracota y hojas fuera de foco detrás
    const platito = ctx.cilindroBisel(0.42, 0.06, tierraMat, { bisel: 0.02 });
    platito.position.set(-1.55, 0.03, -0.7);
    g1.add(platito);
    const botellita = ctx.torno([[0, 0], [0.22, 0], [0.24, 0.52], [0.1, 0.72], [0.09, 0.88], [0, 0.88]], ctx.mat.vidrio('#9e6638', { roughness: 0.12 }), 28);
    botellita.position.set(1.52, 0, -0.65);
    g1.add(botellita);
    ctx.sombraContacto(botellita, { radio: 0.36, opacidad: 0.4 });
  }

  // =========================================================================
  //  ESCENA 2 (3.68–8.53 s) · ERROR 1: Recipiente transparente con algas
  // =========================================================================
  {
    // Frasco de vidrio transparente tipo mason jar
    const perfilJarra = [
      [0, 0], [0.62, 0], [0.7, 0.08], [0.72, 1.38], [0.6, 1.56],
      [0.54, 1.72], [0.58, 1.78], [0.5, 1.8], [0.5, 1.66], [0.64, 1.38], [0.62, 0.1], [0, 0.08],
    ];
    const jarra = ctx.torno(perfilJarra, vidrioMat, 48);
    g2.add(jarra);
    ctx.sombraContacto(jarra, { radio: 0.95, opacidad: 0.45 });

    // Agua verdosa con algas en suspensión
    const aguaAlga = ctx.cilindro(0.61, 1.18, aguaAlgaMat, 40);
    aguaAlga.position.y = 0.67;
    aguaAlga.renderOrder = 1;
    g2.add(aguaAlga);

    // Manchas orgánicas de algas pegadas a la pared interior del vidrio
    const texAlgas = ctx.textura2d(512, 256, (g, w, h) => {
      const r = ctx.azar(88);
      g.clearRect(0, 0, w, h);
      for (let i = 0; i < 65; i++) {
        const cx = r() * w, cy = h * (0.28 + r() * 0.68), rad = 14 + r() * 44;
        const gr = g.createRadialGradient(cx, cy, 2, cx, cy, rad);
        gr.addColorStop(0, `rgba(74, 128, 22, ${0.48 + r() * 0.35})`);
        gr.addColorStop(0.65, `rgba(110, 165, 36, ${0.26 + r() * 0.2})`);
        gr.addColorStop(1, 'rgba(74, 128, 22, 0)');
        g.fillStyle = gr;
        g.beginPath(); g.arc(cx, cy, rad, 0, Math.PI * 2); g.fill();
      }
    });
    const paredAlgas = ctx.etiquetaCilindro(texAlgas, { radio: 0.625, alto: 1.12, arco: Math.PI * 1.9, y: 0.67, brillo: 0.1 });
    paredAlgas.material.transparent = true;
    paredAlgas.material.depthWrite = false;
    paredAlgas.renderOrder = 2;
    g2.add(paredAlgas);
    g2.userData.paredAlgas = paredAlgas;
    jarra.renderOrder = 3;

    // Colonias flotantes de algas dentro del agua
    const algasInst = new THREE.Group();
    const algaMat = ctx.mat.mate(ALGA, { roughness: 0.88, transparent: true, opacity: 0.82 });
    const algasData = [];
    for (let i = 0; i < 28; i++) {
      const m = ctx.esfera(0.04 + rnd() * 0.065, algaMat, 12);
      const ang = rnd() * Math.PI * 2;
      const rad = 0.08 + rnd() * 0.44;
      const y0 = 0.18 + rnd() * 0.96;
      m.position.set(Math.cos(ang) * rad, y0, Math.sin(ang) * rad);
      m.scale.set(1.2, 0.72 + rnd() * 0.6, 1.0);
      algasInst.add(m);
      algasData.push({ m, y0, ang, rad, f: 0.7 + rnd() * 1.2 });
    }
    g2.add(algasInst);
    g2.userData.algas = algasData;

    // Raíces algo teñidas de verde
    const raices2 = crearRaices(18, 0.95, raizAlgaMat, 22);
    raices2.position.y = 1.54;
    g2.add(raices2);

    // Canasta superior + plantita
    const tapaJarra = ctx.torno([[0.36, 0], [0.54, 0.08], [0.59, 0.18], [0.59, 0.25], [0.46, 0.25], [0.34, 0.04]], carbonMat, 36);
    tapaJarra.position.y = 1.58;
    g2.add(tapaJarra);
    g2.add(crearArcillaExpandida(0.36, 1.82, 23));
    const lechuga2 = crearLechuga(0.88, 202);
    lechuga2.position.y = 1.84;
    g2.add(lechuga2);

    // Haz de luz cálida entrando desde el costado (muestra la exposición a la luz)
    const hazMat = new THREE.MeshBasicMaterial({
      color: '#ffe9a6',
      transparent: true,
      opacity: 0.11,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const haz = new THREE.Mesh(new THREE.ConeGeometry(1.1, 3.6, 28, 1, true), hazMat);
    haz.position.set(-1.45, 1.48, 0.25);
    haz.rotation.z = -1.08;
    haz.rotation.y = 0.2;
    haz.renderOrder = 4;
    g2.add(haz);
    g2.userData.haz = haz;

    // Funda opaca color terracota que sugiere cómo cubrir el frasco (entra en la segunda mitad)
    const funda = ctx.torno([[0.77, 0.05], [0.78, 1.32], [0.73, 1.35], [0.72, 0.05]], tierraMat, 40);
    funda.position.set(1.45, 0, 0);
    g2.add(funda);
    g2.userData.funda = funda;
  }

  // =========================================================================
  //  ESCENA 3 (8.53–13.43 s) · ERROR 2: Medidor y exceso de nutrientes
  // =========================================================================
  {
    // Vaso medidor graduado
    const vasoGrad = ctx.torno([
      [0, 0], [0.64, 0], [0.68, 0.08], [0.74, 1.82], [0.8, 1.9], [0.74, 1.92],
      [0.68, 1.82], [0.61, 0.09], [0, 0.08],
    ], vidrioMat, 48);
    g3.add(vasoGrad);
    ctx.sombraContacto(vasoGrad, { radio: 0.95, opacidad: 0.42 });

    // Marcas graduadas en el vidrio (línea segura verde + zona alerta terracota)
    const texEscala = ctx.textura2d(512, 512, (g, w, h) => {
      g.clearRect(0, 0, w, h);
      g.strokeStyle = 'rgba(255,255,255,0.88)';
      g.fillStyle = 'rgba(255,255,255,0.92)';
      g.font = '700 26px Inter';
      g.textAlign = 'left';
      const niveles = [
        { y: 0.84, t: '50 mL', c: null },
        { y: 0.65, t: '100 mL  ✓', c: '#6ef07e' },
        { y: 0.46, t: '150 mL', c: null },
        { y: 0.28, t: '200 mL  !', c: '#ff8a5b' },
        { y: 0.14, t: '250 mL', c: '#ff6f52' },
      ];
      // Banda de peligro arriba
      g.fillStyle = 'rgba(220, 92, 58, 0.22)';
      g.fillRect(0, h * 0.08, w, h * 0.34);
      niveles.forEach(n => {
        const yy = n.y * h;
        g.strokeStyle = n.c || 'rgba(255,255,255,0.85)';
        g.lineWidth = n.c ? 7 : 4;
        g.beginPath(); g.moveTo(95, yy); g.lineTo(245, yy); g.stroke();
        g.fillStyle = n.c || 'rgba(255,255,255,0.9)';
        g.fillText(n.t, 260, yy + 9);
      });
    });
    const escalaMesh = ctx.etiquetaCilindro(texEscala, { radio: 0.725, alto: 1.56, arco: Math.PI * 0.88, y: 0.94, brillo: 0.05 });
    escalaMesh.material.transparent = true;
    escalaMesh.material.depthWrite = false;
    g3.add(escalaMesh);

    // Líquido interior que sube y se satura de color oscuro (sin transmission conflictiva)
    const liqNutriMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#6ed4a0'),
      roughness: 0.12,
      clearcoat: 0.9,
      transparent: true,
      opacity: 0.78,
    });
    const liqNutri = new THREE.Mesh(new THREE.CylinderGeometry(0.64, 0.59, 1.0, 36), liqNutriMat);
    liqNutri.geometry.translate(0, 0.5, 0);
    liqNutri.position.y = 0.08;
    liqNutri.renderOrder = 1;
    g3.add(liqNutri);
    escalaMesh.renderOrder = 3;
    vasoGrad.renderOrder = 2;
    g3.userData.liq = liqNutri;
    g3.userData.liqMat = liqNutriMat;

    // Anillo de onda en la superficie
    const ondaMat = new THREE.MeshBasicMaterial({ color: '#c4ffe0', transparent: true, opacity: 0.7 });
    const onda = new THREE.Mesh(new THREE.RingGeometry(0.12, 0.17, 36), ondaMat);
    onda.rotation.x = -Math.PI / 2;
    g3.add(onda);
    g3.userData.onda = onda;

    // Botellas ámbar A y B a los lados con etiquetas elegantes
    function crearBotellaNutriente(letra, subtitulo, acento, x, z, rotY) {
      const b = new THREE.Group();
      const ambarMat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#8f4717'),
        roughness: 0.12,
        clearcoat: 1.0,
        transparent: true,
        opacity: 0.9,
      });
      const cuerpo = ctx.torno([[0, 0], [0.34, 0], [0.36, 0.06], [0.36, 0.92], [0.22, 1.12], [0.16, 1.24], [0.16, 1.38], [0, 1.38]], ambarMat, 36);
      b.add(cuerpo);
      const tapa = ctx.cilindroBisel(0.185, 0.22, carbonMat, { bisel: 0.02 });
      tapa.position.y = 1.41;
      b.add(tapa);
      const texEti = ctx.textura2d(512, 320, (g, w, h) => {
        g.fillStyle = BLANCO; g.fillRect(0, 0, w, h);
        g.fillStyle = acento; g.fillRect(0, 0, w, 28); g.fillRect(0, h - 18, w, 18);
        g.fillStyle = VERDE_OSCURO; g.font = '700 32px Inter'; g.textAlign = 'center';
        g.fillText('SOLUCIÓN', w / 2, 86);
        g.font = '900 116px "Archivo Black"'; g.fillText(letra, w / 2, 206);
        g.fillStyle = '#5a5a52'; g.font = '600 28px Inter'; g.fillText(subtitulo, w / 2, 266);
      });
      b.add(ctx.etiquetaCilindro(texEti, { radio: 0.365, alto: 0.62, arco: Math.PI * 1.15, y: 0.48 }));
      b.position.set(x, 0, z);
      b.rotation.y = rotY;
      ctx.sombraContacto(b, { radio: 0.55, opacidad: 0.4 });
      return b;
    }
    g3.add(crearBotellaNutriente('A', 'HIDROPONÍA', '#3a8c4e', -1.28, -0.35, 0.32));
    g3.add(crearBotellaNutriente('B', 'MINERALES', '#b06538', 1.28, -0.45, -0.35));

    // Pipeta de vidrio soltando gotas concentradas desde arriba
    const pipeta = new THREE.Group();
    const tuboPip = ctx.torno([[0.015, 0], [0.02, 0.14], [0.065, 0.38], [0.065, 1.3], [0, 1.3]], vidrioMat, 24);
    pipeta.add(tuboPip);
    const bulbo = ctx.esfera(0.11, ctx.mat.goma(TIERRA, { roughness: 0.65 }), 20);
    bulbo.scale.set(1, 1.45, 1);
    bulbo.position.y = 1.35;
    pipeta.add(bulbo);
    pipeta.position.set(0.05, 2.28, 0.05);
    pipeta.rotation.z = -0.14;
    g3.add(pipeta);

    const gotaNutriMat = ctx.mat.emisivo('#5bc966', 0.4, { color: '#397d31', roughness: 0.1 });
    const gotas = [0, 1, 2].map(() => {
      const m = ctx.esfera(0.055, gotaNutriMat, 16);
      m.scale.set(0.85, 1.28, 0.85);
      g3.add(m);
      return m;
    });
    g3.userData.gotas = gotas;
  }

  // =========================================================================
  //  ESCENA 4 (13.43–20.30 s) · ERROR 3: Medidor digital de pH (5.5 – 6.5)
  // =========================================================================
  const lcdCanvas = document.createElement('canvas');
  lcdCanvas.width = 512;
  lcdCanvas.height = 384;
  const lcdCtx = lcdCanvas.getContext('2d');
  const lcdTex = new THREE.CanvasTexture(lcdCanvas);
  lcdTex.colorSpace = THREE.SRGBColorSpace;

  let ultimoPhStr = '';
  function actualizarLCD(valPh, okP) {
    const clave = valPh.toFixed(1) + '_' + Math.round(okP * 20);
    if (clave === ultimoPhStr) return;
    ultimoPhStr = clave;
    const g = lcdCtx, w = 512, h = 384;
    g.fillStyle = okP > 0.5 ? '#102e20' : '#2e1d16';
    g.fillRect(0, 0, w, h);
    // Cabecera
    g.fillStyle = okP > 0.5 ? '#7bf07e' : '#ff9966';
    g.font = '700 34px Inter';
    g.textAlign = 'left';
    g.fillText('MEDIDOR pH', 36, 58);
    g.textAlign = 'right';
    g.fillText(okP > 0.5 ? 'OK ✓' : 'AJUSTAR', w - 36, 58);
    // Número grande
    g.fillStyle = '#ffffff';
    g.font = '700 156px Inter';
    g.textAlign = 'center';
    g.fillText(valPh.toFixed(1), w / 2, 224);
    // Barra de rango 4.0 -> 8.5 con zona ideal 5.5 -> 6.5 resaltada
    const bx = 42, by = 278, bw = w - 84, bh = 30;
    g.fillStyle = 'rgba(255,255,255,0.16)';
    g.beginPath(); g.roundRect(bx, by, bw, bh, 15); g.fill();
    const px = v => bx + ((v - 4.0) / 4.5) * bw;
    g.fillStyle = '#4ad86a';
    g.beginPath(); g.roundRect(px(5.5), by, px(6.5) - px(5.5), bh, 8); g.fill();
    // Aguja del valor actual
    const mx = Math.max(bx, Math.min(bx + bw, px(valPh)));
    g.fillStyle = '#ffffff';
    g.beginPath(); g.roundRect(mx - 6, by - 10, 12, bh + 20, 6); g.fill();
    // Etiquetas de rango
    g.fillStyle = 'rgba(255,255,255,0.78)';
    g.font = '600 28px Inter';
    g.textAlign = 'center';
    g.fillText('Rango ideal hoja: 5.5 – 6.5', w / 2, 352);
    lcdTex.needsUpdate = true;
  }
  actualizarLCD(7.8, 0);

  {
    // Vaso limpio con agua nutritiva
    const vaso4 = ctx.torno([[0, 0], [0.64, 0], [0.68, 0.08], [0.7, 1.38], [0.64, 1.4], [0.6, 0.09], [0, 0.08]], vidrioMat, 44);
    vaso4.position.set(0, 0, 0);
    g4.add(vaso4);
    ctx.sombraContacto(vaso4, { radio: 0.92, opacidad: 0.4 });
    const agua4 = ctx.cilindro(0.59, 0.98, aguaMat, 36);
    agua4.position.y = 0.58;
    g4.add(agua4);
    const burbujas4 = ctx.particulas({ tipo: 'burbujas', cantidad: 16, centro: [0, 0.55, 0], zona: [0.85, 0.85, 0.85], tam: 0.024, velocidad: 0.4, semilla: 44 });
    g4.add(burbujas4);
    g4.userData.burbujas = burbujas4;

    // Medidor digital de pH estilizado (cuerpo blanco mate, grip verde salvia, pantalla luminosa)
    const meter = new THREE.Group();
    const cuerpo = ctx.caja(0.68, 1.72, 0.24, ceramicaMat, 0.075);
    cuerpo.position.y = 0.86;
    meter.add(cuerpo);
    const banda = ctx.caja(0.7, 0.46, 0.255, ctx.mat.goma('#3a7d50', { roughness: 0.55 }), 0.04);
    banda.position.y = 0.36;
    meter.add(banda);
    const biselLcd = ctx.caja(0.54, 0.44, 0.04, carbonMat, 0.03);
    biselLcd.position.set(0, 1.18, 0.118);
    meter.add(biselLcd);
    const pantalla = new THREE.Mesh(
      new THREE.PlaneGeometry(0.49, 0.37),
      new THREE.MeshBasicMaterial({ map: lcdTex })
    );
    pantalla.position.set(0, 1.18, 0.142);
    meter.add(pantalla);
    // Botones minimalistas
    ['#6ef07e', '#d8d4c8'].forEach((c, i) => {
      const btn = ctx.cilindroBisel(0.055, 0.045, ctx.mat.plastico(c, { roughness: 0.3 }), { bisel: 0.01 });
      btn.rotation.x = Math.PI / 2;
      btn.position.set(i === 0 ? -0.14 : 0.14, 0.78, 0.125);
      meter.add(btn);
    });
    // Sonda metálica inmersa en el agua
    const sondaCuerpo = ctx.cilindro(0.085, 0.88, carbonMat, 24);
    sondaCuerpo.position.y = -0.44;
    meter.add(sondaCuerpo);
    const punta = ctx.esfera(0.085, vidrioMat, 18);
    punta.position.y = -0.88;
    meter.add(punta);

    meter.position.set(0, 1.18, 0.04);
    meter.rotation.z = -0.05;
    meter.rotation.x = -0.06;
    g4.add(meter);
    g4.userData.meter = meter;

    // Gotero de calibración pequeño al lado
    const gotero = ctx.torno([[0, 0], [0.22, 0], [0.22, 0.52], [0.1, 0.72], [0.09, 0.85], [0, 0.85]], ceramicaMat, 24);
    gotero.position.set(-1.18, 0, -0.35);
    g4.add(gotero);
    ctx.sombraContacto(gotero, { radio: 0.32, opacidad: 0.38 });
  }

  // =========================================================================
  //  ESCENA 5A (20.30–24.10 s) · Huerto hidropónico casero completo (NFT)
  // =========================================================================
  {
    const banco = new THREE.Group();
    // Patas A-frame en madera cálida
    [-1.45, 1.45].forEach(x => {
      const p1 = ctx.caja(0.11, 1.55, 0.11, maderaMat, 0.02); p1.position.set(x, 0.76, 0.42); p1.rotation.x = -0.18; banco.add(p1);
      const p2 = ctx.caja(0.11, 1.55, 0.11, maderaMat, 0.02); p2.position.set(x, 0.76, -0.42); p2.rotation.x = 0.18; banco.add(p2);
      const trav = ctx.caja(0.1, 0.09, 0.92, maderaMat, 0.02); trav.position.set(x, 0.56, 0); banco.add(trav);
    });
    // 2 canales NFT escalonados llenos de lechugas saludables
    const niveles = [
      { y: 1.05, z: -0.26, xOff: -0.05 },
      { y: 0.62, z: 0.34, xOff: 0.05 },
    ];
    niveles.forEach((nv, idx) => {
      const canal = ctx.caja(3.5, 0.24, 0.44, ceramicaMat, 0.045);
      canal.position.set(nv.xOff, nv.y, nv.z);
      banco.add(canal);
      // Lámina sutil de agua asomando en la boca lateral
      const tapaC = ctx.caja(0.06, 0.26, 0.46, carbonMat, 0.015);
      tapaC.position.set(nv.xOff - 1.74, nv.y, nv.z);
      banco.add(tapaC);
      const tapaC2 = tapaC.clone();
      tapaC2.position.x = nv.xOff + 1.74;
      banco.add(tapaC2);

      // 3 lechugas frondosas por canal (6 en total)
      [-1.1, 0, 1.1].forEach((lx, j) => {
        const pot = ctx.cilindroBisel(0.16, 0.09, carbonMat, { bisel: 0.015 });
        pot.position.set(nv.xOff + lx, nv.y + 0.13, nv.z);
        banco.add(pot);
        const le = crearLechuga(0.84 + (idx * 0.08), 500 + idx * 10 + j);
        le.position.set(nv.xOff + lx, nv.y + 0.16, nv.z);
        banco.add(le);
      });
    });
    // Depósito nutritivo inferior + tubo de retorno limpio
    const deposito = ctx.caja(1.15, 0.42, 0.72, ctx.mat.plastico('#2c4d3a', { roughness: 0.4 }), 0.05);
    deposito.position.set(-0.95, 0.21, 0.2);
    banco.add(deposito);
    ctx.sombraContacto(deposito, { radio: 0.85, opacidad: 0.45 });
    banco.add(ctx.tubo([[-0.6, 0.4, 0.2], [1.45, 0.42, 0.34], [1.72, 0.62, 0.34]], 0.032, carbonMat, 24));
    banco.add(ctx.tubo([[-1.42, 0.4, 0.18], [-1.72, 1.05, -0.26]], 0.032, carbonMat, 24));
    g5a.add(banco);
    g5a.userData.banco = banco;
  }

  // =========================================================================
  //  ESCENA 5B (24.10–30.00 s) · HERO 3D EBOOK MOCKUP + CTA
  // =========================================================================
  {
    const libro = new THREE.Group();
    const W = 2.02, H = 2.92, D = 0.28;

    // Portada de altísima resolución en verde natural, blanco y acento tierra
    const texPortada = ctx.textura2d(1024, 1536, (g, w, h) => {
      // Fondo limpio blanco marfil
      g.fillStyle = '#f6f3eb';
      g.fillRect(0, 0, w, h);

      // Bloque superior elegante verde bosque con curva orgánica
      g.fillStyle = '#18442c';
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(w, 0);
      g.lineTo(w, h * 0.61);
      g.quadraticCurveTo(w * 0.5, h * 0.68, 0, h * 0.59);
      g.closePath();
      g.fill();

      // Líneas decorativas tierra/terracota
      g.strokeStyle = '#c47c50';
      g.lineWidth = 8;
      g.beginPath();
      g.moveTo(0, h * 0.612);
      g.quadraticCurveTo(w * 0.5, h * 0.702, w, h * 0.632);
      g.stroke();

      // Etiqueta superior
      g.fillStyle = '#92f09a';
      g.font = '700 32px Inter';
      g.textAlign = 'center';
      g.letterSpacing = '6px';
      g.fillText('GUÍA PRÁCTICA PASO A PASO', w / 2, 128);
      g.letterSpacing = '0px';

      // Emblema minimalista de gota + hoja hidropónica
      g.save();
      g.translate(w / 2, 345);
      // Aro sutil
      g.strokeStyle = 'rgba(146, 240, 154, 0.28)';
      g.lineWidth = 5;
      g.beginPath(); g.arc(0, 0, 118, 0, Math.PI * 2); g.stroke();
      // Hoja izquierda
      g.fillStyle = '#6ce376';
      g.beginPath();
      g.moveTo(0, 62);
      g.bezierCurveTo(-92, 40, -98, -56, -8, -82);
      g.bezierCurveTo(6, -18, 12, 36, 0, 62);
      g.fill();
      // Hoja derecha
      g.fillStyle = '#b4f69c';
      g.beginPath();
      g.moveTo(0, 62);
      g.bezierCurveTo(18, 10, 16, -42, 74, -56);
      g.bezierCurveTo(88, 8, 56, 54, 0, 62);
      g.fill();
      // Gota de agua limpia
      g.fillStyle = '#e8fff2';
      g.beginPath();
      g.moveTo(0, 96);
      g.bezierCurveTo(-22, 96, -24, 70, 0, 48);
      g.bezierCurveTo(24, 70, 22, 96, 0, 96);
      g.fill();
      g.restore();

      // Título principal nítido
      g.fillStyle = '#ffffff';
      g.font = '400 94px "Archivo Black"';
      g.textAlign = 'center';
      g.fillText('TU PRIMER', w / 2, 620);
      g.fillStyle = '#7bf07e';
      g.font = '400 108px "Archivo Black"';
      g.fillText('HUERTO', w / 2, 738);
      g.fillStyle = '#ffffff';
      g.font = '400 84px "Archivo Black"';
      g.fillText('HIDROPÓNICO', w / 2, 838);

      // Zona inferior clara con subtítulo editorial
      g.fillStyle = '#203828';
      g.font = '600 42px Inter';
      g.fillText('Cultiva lechugas frescas', w / 2, 1148);
      g.fillText('en casa desde cero', w / 2, 1206);

      // Acento sutil y sello digital
      g.fillStyle = '#b36e46';
      g.fillRect(w / 2 - 70, 1264, 140, 6);
      g.fillStyle = '#1c4a32';
      g.beginPath(); g.roundRect(w / 2 - 225, 1324, 450, 74, 37); g.fill();
      g.fillStyle = '#ffffff';
      g.font = '700 28px Inter';
      g.fillText('EDICIÓN DIGITAL · EBOOK', w / 2, 1372);
    });

    // Textura fina de páginas en el canto derecho
    const texPaginas = ctx.textura2d(128, 512, (g, w, h) => {
      g.fillStyle = '#eee8da'; g.fillRect(0, 0, w, h);
      for (let x = 0; x < w; x += 4) {
        g.fillStyle = x % 8 === 0 ? 'rgba(90,78,60,0.22)' : 'rgba(255,255,255,0.25)';
        g.fillRect(x, 0, 2, h);
      }
    });

    const portadaMat = new THREE.MeshPhysicalMaterial({ map: texPortada, roughness: 0.32, clearcoat: 0.42, clearcoatRoughness: 0.25 });
    const lomoMat = ctx.mat.plastico('#123622', { roughness: 0.48 });
    const paginasMat = ctx.mat.mate('#f0ebde', { map: texPaginas, roughness: 0.85 });

    // Tapa frontal + trasera + lomo + bloque de páginas
    const portada = ctx.caja(W, H, 0.045, portadaMat, 0.015);
    portada.position.set(0, 0, D / 2);
    libro.add(portada);
    const contra = ctx.caja(W, H, 0.04, lomoMat, 0.015);
    contra.position.set(0, 0, -D / 2);
    libro.add(contra);
    const lomo = ctx.caja(0.065, H, D + 0.04, lomoMat, 0.02);
    lomo.position.set(-W / 2, 0, 0);
    libro.add(lomo);
    const paginas = ctx.caja(W - 0.08, H - 0.1, D - 0.04, paginasMat, 0.01);
    paginas.position.set(0.015, 0, 0);
    libro.add(paginas);

    libro.position.set(0, 1.84, 0);
    libro.scale.setScalar(0.71);
    g5b.add(libro);
    g5b.userData.libro = libro;
    ctx.sombraContacto(libro, { radio: 1.25, opacidad: 0.48, alto: 2.3 });

    // Hojas estilizadas flotando suavemente detrás (nunca tapan el texto de la portada)
    const hojasOrbe = [];
    for (let i = 0; i < 8; i++) {
      const m = new THREE.Mesh(gHojaInt, hojaMats[i % hojaMats.length]);
      m.scale.setScalar(0.68 + rnd() * 0.35);
      g5b.add(m);
      hojasOrbe.push({ m, ang: (i / 8) * Math.PI * 2, r: 1.85 + rnd() * 0.45, y0: 0.85 + rnd() * 2.2, f: 0.55 + rnd() * 0.55 });
    }
    g5b.userData.hojas = hojasOrbe;
  }

  // ---- Cámara dinámica por escenas (encuadres 9:16 con aire en zonas seguras) ----
  function posCamara(t) {
    if (t < ESCENAS[0].fin) {
      const p = ctx.entre(t, 0, ESCENAS[0].fin, 'suave');
      return { pos: [0.42 - p * 0.78, 2.55 - p * 0.28, 6.45 - p * 0.92], mira: [0, 1.05, 0], fov: 36, apertura: 0.42 };
    }
    if (t < ESCENAS[1].fin) {
      const p = ctx.entre(t, ESCENAS[1].ini, ESCENAS[1].fin, 'suave');
      return { pos: [-1.05 + p * 1.55, 2.15 + p * 0.14, 7.65 - p * 0.85], mira: [0.18, 1.15, 0], fov: 38, apertura: 0.45 };
    }
    if (t < ESCENAS[2].fin) {
      const p = ctx.entre(t, ESCENAS[2].ini, ESCENAS[2].fin, 'suave');
      return { pos: [0.85 - p * 1.2, 2.55 - p * 0.2, 8.75 - p * 0.78], mira: [0, 1.18, 0], fov: 39, apertura: 0.40 };
    }
    if (t < ESCENAS[3].fin) {
      const p = ctx.entre(t, ESCENAS[3].ini, ESCENAS[3].fin, 'suave');
      return { pos: [-0.32 + p * 0.64, 2.38 - p * 0.14, 7.85 - p * 0.8], mira: [0, 1.72, 0.06], fov: 39, apertura: 0.40 };
    }
    if (t < CORTE_EBOOK) {
      const p = ctx.entre(t, ESCENAS[4].ini, CORTE_EBOOK, 'suave');
      return { pos: [-1.75 + p * 2.65, 2.38 + p * 0.16, 8.95 - p * 0.95], mira: [0, 0.96, 0.05], fov: 40, apertura: 0.34 };
    }
    const p = ctx.entre(t, CORTE_EBOOK, 30.0, 'salida');
    return { pos: [0.82 - p * 0.58, 2.08 - p * 0.1, 8.85 - p * 0.72], mira: [0, 1.62, 0], fov: 34, apertura: 0.36 };
  }

  // ---- Helpers de tipografía 2D limpia dentro de zona segura móvil ----
  function textoConContorno(g, txt, x, y, color = '#ffffff', shadow = 0.65) {
    g.save();
    g.shadowColor = `rgba(0,0,0,${shadow})`;
    g.shadowBlur = 18 * ctx.u;
    g.shadowOffsetY = 5 * ctx.u;
    g.lineJoin = 'round';
    g.lineWidth = 7 * ctx.u;
    g.strokeStyle = 'rgba(5, 16, 10, 0.82)';
    g.strokeText(txt, x, y);
    g.fillStyle = color;
    g.fillText(txt, x, y);
    g.restore();
  }

  function dibujarPastillaSuperior(g, etiqueta, lineas, colorEtiqueta, p) {
    if (p <= 0.01) return;
    const u = ctx.u, W = ctx.ancho, H = ctx.alto;
    const sube = (1 - ctx.ease.salida(p)) * 26 * u;
    g.save();
    g.globalAlpha = Math.min(1, p * 1.4);
    g.textAlign = 'center';
    g.textBaseline = 'middle';

    // Etiqueta superior en zona segura (sube ligeramente para dejar aire sobre el protagonista)
    const ey = H * 0.118 + sube;
    g.font = `700 ${Math.round(28 * u)}px Inter`;
    const ew = g.measureText(etiqueta).width + 44 * u;
    g.fillStyle = colorEtiqueta;
    g.beginPath(); g.roundRect(W / 2 - ew / 2, ey - 24 * u, ew, 48 * u, 24 * u); g.fill();
    g.fillStyle = '#081a10';
    g.fillText(etiqueta, W / 2, ey + 1 * u);

    // Titular grande limpio
    const lh = 56 * u;
    let ty = ey + 66 * u;
    g.font = `400 ${Math.round(52 * u)}px "Archivo Black"`;
    lineas.forEach(ln => {
      textoConContorno(g, ln.txt, W / 2, ty, ln.col || '#ffffff', 0.55);
      ty += lh;
    });
    g.restore();
  }

  function dibujarSubtitulos(g, t) {
    // En 5B tras terminar la voz se oculta para dejar lucir el cierre CTA limpio
    if (t > 28.55) return;
    const activo = BLOQUES.find(b => t >= b.ini - 0.06 && t <= b.fin + 0.16);
    if (!activo) return;

    const u = ctx.u, W = ctx.ancho, H = ctx.alto;
    const yBase = t >= CORTE_EBOOK ? H * 0.745 : H * 0.74;
    const fadeIn = ctx.entre(t, activo.ini - 0.06, activo.ini + 0.06, 'salida');
    const popY = (1 - fadeIn) * 16 * u;

    g.save();
    g.globalAlpha = fadeIn;
    g.textBaseline = 'middle';
    const fontSize = Math.round(48 * u);
    const space = 24 * u;

    // Medir bloque con aire generoso entre palabras para evitar que se peguen
    g.font = `800 ${fontSize}px Inter`;
    const items = activo.palabras.map(pw => {
      const hablando = t >= pw[1] - 0.02 && t <= pw[2] + 0.04;
      const clave = esClave(pw[0]);
      const limpio = pw[0];
      return { txt: limpio.toUpperCase(), w: g.measureText(limpio.toUpperCase()).width, hablando, clave };
    });
    const totalW = items.reduce((s, it) => s + it.w, 0) + space * Math.max(0, items.length - 1);
    const maxW = W * 0.84;
    const esc = Math.min(1, maxW / Math.max(1, totalW));

    // Fondo sutil tipo cristal oscuro para legibilidad 100% sobre agua/madera/hojas
    const padX = 28 * u, padY = 18 * u;
    const pillW = Math.min(W * 0.92, totalW * esc + padX * 2);
    const pillH = fontSize * esc + padY * 2;
    g.fillStyle = 'rgba(7, 22, 14, 0.62)';
    g.beginPath();
    g.roundRect(W / 2 - pillW / 2, yBase - pillH / 2 + popY, pillW, pillH, 24 * u);
    g.fill();

    let cx = W / 2 - (totalW * esc) / 2;
    g.translate(0, yBase + popY);
    items.forEach(it => {
      const ww = it.w * esc;
      const mx = cx + ww / 2;
      g.save();
      g.translate(mx, 0);
      const sPop = it.hablando ? 1.055 : 1.0;
      g.scale(esc * sPop, esc * sPop);
      g.textAlign = 'center';
      const col = it.clave ? VERDE_CLARO : '#ffffff';
      g.lineWidth = 7 * u;
      g.lineJoin = 'round';
      g.strokeStyle = 'rgba(5, 14, 9, 0.92)';
      g.strokeText(it.txt, 0, 2 * u);
      g.fillStyle = col;
      g.fillText(it.txt, 0, 2 * u);
      g.restore();
      cx += ww + space * esc;
    });
    g.restore();
  }

  function dibujarCTA(g, t) {
    if (t < CORTE_EBOOK) return;
    const p = ctx.entre(t, CORTE_EBOOK + 0.05, CORTE_EBOOK + 0.65, 'salida');
    const pBtn = ctx.entre(t, 26.2, 26.8, 'rebote');
    const u = ctx.u, W = ctx.ancho, H = ctx.alto;

    // Arriba: mensaje claro de valor (zona segura)
    g.save();
    g.globalAlpha = p;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    const ty = H * 0.145 + (1 - p) * 20 * u;
    g.font = `400 ${Math.round(48 * u)}px "Archivo Black"`;
    textoConContorno(g, 'APRENDE HIDROPONÍA', W / 2, ty, '#ffffff', 0.55);
    g.font = `400 ${Math.round(52 * u)}px "Archivo Black"`;
    textoConContorno(g, 'DESDE CERO 🌱', W / 2, ty + 62 * u, VERDE_CLARO, 0.55);
    g.restore();

    // Abajo: botón CTA protagonista (se ilumina al decir "Encuéntralo en el enlace de mi perfil")
    if (pBtn > 0.01) {
      const cy = H * 0.832;
      const pulse = 1 + 0.025 * Math.sin((t - 26.8) * 6.5) * ctx.entre(t, 26.8, 27.3);
      g.save();
      g.globalAlpha = Math.min(1, pBtn);
      g.translate(W / 2, cy);
      g.scale(pulse * (0.85 + 0.15 * Math.min(1, pBtn)), pulse * (0.85 + 0.15 * Math.min(1, pBtn)));
      const bw = 660 * u, bh = 94 * u;
      g.shadowColor = 'rgba(110, 240, 122, 0.42)';
      g.shadowBlur = 28 * u;
      g.fillStyle = VERDE_CLARO;
      g.beginPath(); g.roundRect(-bw / 2, -bh / 2, bw, bh, 47 * u); g.fill();
      g.shadowBlur = 0;
      g.fillStyle = '#072011';
      g.font = `900 ${Math.round(38 * u)}px Inter`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText('ENLACE EN MI PERFIL →', 0, 2 * u);
      g.restore();
    }
  }

  return {
    momentos: [
      { t: 1.6,  nombre: 'escena 1 · gancho lechuga' },
      { t: 6.2,  nombre: 'escena 2 · error 1 algas' },
      { t: 11.4, nombre: 'escena 3 · error 2 nutrientes' },
      { t: 18.2, nombre: 'escena 4 · error 3 pH 6.0' },
      { t: 22.3, nombre: 'escena 5a · huerto NFT' },
      { t: 27.8, nombre: 'escena 5b · mockup ebook CTA' },
    ],
    pintar(t) {
      // Visibilidad limpia por corte
      const s1 = t < ESCENAS[0].fin;
      const s2 = t >= ESCENAS[1].ini && t < ESCENAS[1].fin;
      const s3 = t >= ESCENAS[2].ini && t < ESCENAS[2].fin;
      const s4 = t >= ESCENAS[3].ini && t < ESCENAS[3].fin;
      const s5a = t >= ESCENAS[4].ini && t < CORTE_EBOOK;
      const s5b = t >= CORTE_EBOOK;

      g1.visible = s1; g2.visible = s2; g3.visible = s3;
      g4.visible = s4; g5a.visible = s5a; g5b.visible = s5b;
      mesa.visible = !s5b;
      setSueloEbook(s5b);

      // Cámara con ligera deriva de cine
      const c = posCamara(t);
      const dx = Math.sin(t * 0.9) * 0.035;
      const dy = Math.cos(t * 0.7) * 0.025;
      ctx.camara.position.set(c.pos[0] + dx, c.pos[1] + dy, c.pos[2]);
      ctx.camara.lookAt(c.mira[0], c.mira[1], c.mira[2]);
      ctx.camara.fov = c.fov;
      ctx.camara.updateProjectionMatrix();
      ctx.post.foco(c.mira);
      ctx.post.apertura(c.apertura);

      motas.pintar(t, 1);

      // Animaciones vivas por escena
      if (s1) {
        g1.userData.burbujas.pintar(t, 1);
        g1.userData.lechuga.rotation.y = 0.06 * Math.sin(t * 1.4);
        ctx.entrada(g1, t, 0.0, { desde: 'escala', dur: 0.45 });
      }
      if (s2) {
        const lt = t - ESCENAS[1].ini;
        g2.userData.algas.forEach(a => {
          a.m.position.y = a.y0 + Math.sin(t * a.f + a.ang) * 0.05;
          a.m.position.x = Math.cos(a.ang + t * 0.14) * a.rad;
          a.m.position.z = Math.sin(a.ang + t * 0.14) * a.rad;
        });
        g2.userData.haz.material.opacity = 0.09 + 0.04 * Math.sin(t * 2.5);
        // Funda protectora entra como sugerencia visual en la segunda mitad
        const pf = ctx.entre(lt, 2.2, 3.1, 'rebote');
        g2.userData.funda.visible = pf > 0.02;
        g2.userData.funda.position.set(1.85 - pf * 0.52, 0, 0);
        g2.userData.funda.rotation.y = lt * 0.25;
      }
      if (s3) {
        const pLlen = ctx.entre(t, 9.0, 12.9, 'suave');
        const hLiq = 0.55 + pLlen * 1.05;
        g3.userData.liq.scale.set(1, hLiq, 1);
        // Color cambia de verde fresco → sobrecargado oscuro
        g3.userData.liqMat.color.set('#6ed4a0').lerp(new THREE.Color('#284c14'), pLlen);
        // Gotas cayendo en ciclo
        g3.userData.gotas.forEach((gm, i) => {
          const fase = ((t - ESCENAS[2].ini) * 1.55 + i / 3) % 1;
          gm.position.set(0.0, 2.24 - fase * (2.24 - hLiq), 0.02);
          gm.visible = fase > 0.02 && fase < 0.98;
        });
        const fOnda = ((t - ESCENAS[2].ini) * 1.55) % 1;
        g3.userData.onda.position.set(0, hLiq + 0.095, 0.02);
        const sO = 0.4 + fOnda * 2.4;
        g3.userData.onda.scale.set(sO, sO, 1);
        g3.userData.onda.material.opacity = (1 - fOnda) * 0.65;
      }
      if (s4) {
        g4.userData.burbujas.pintar(t, 1);
        const pCal = ctx.entre(t, 15.6, 18.0, 'suave');
        const val = 7.8 - pCal * 1.8 + 0.08 * Math.sin(t * 5) * (1 - pCal);
        const okP = ctx.entre(t, 17.5, 18.1, 'suave');
        actualizarLCD(val, okP);
        g4.userData.meter.position.y = 1.18 + 0.02 * Math.sin(t * 1.8);
      }
      if (s5a) {
        g5a.userData.banco.rotation.y = Math.sin((t - ESCENAS[4].ini) * 0.45) * 0.08;
      }
      if (s5b) {
        const lt = t - CORTE_EBOOK;
        const pEnt = ctx.entre(lt, 0, 0.65, 'rebote');
        const lb = g5b.userData.libro;
        lb.position.y = 1.82 + (1 - pEnt) * -0.45 + Math.sin(lt * 1.5) * 0.04;
        lb.rotation.y = -0.34 + Math.sin(lt * 0.6) * 0.14 + (1 - pEnt) * 0.6;
        lb.rotation.x = 0.04 + Math.cos(lt * 0.9) * 0.02;
        lb.rotation.z = -0.02;
        g5b.userData.hojas.forEach((h, i) => {
          const a = h.ang + lt * 0.25;
          // Órbita estrictamente detrás del libro (z <= -0.95) para jamás tapar la portada
          h.m.position.set(Math.cos(a) * h.r, h.y0 + Math.sin(lt * h.f + i) * 0.16, -1.25 - Math.abs(Math.sin(a)) * 0.75);
          h.m.rotation.set(0.5 + lt * 0.3, a, lt * 0.2);
        });
      }
    },
    dibujar2d(g, t) {
      // Encabezados de escena en zona segura superior
      if (t < ESCENAS[0].fin) {
        dibujarPastillaSuperior(g, 'HIDROPONÍA EN CASA', [
          { txt: '3 ERRORES AL', col: '#ffffff' },
          { txt: 'COMENZAR EN HIDROPONÍA', col: VERDE_CLARO },
        ], VERDE_CLARO, ctx.entre(t, 0.0, 0.4));
      } else if (t < ESCENAS[1].fin) {
        dibujarPastillaSuperior(g, 'ERROR 1 DE 3', [
          { txt: 'RAÍCES EXPUESTAS', col: '#ffffff' },
          { txt: 'A LA LUZ', col: '#ff9c6e' },
        ], '#ff9c6e', ctx.entre(t, ESCENAS[1].ini, ESCENAS[1].ini + 0.35));
      } else if (t < ESCENAS[2].fin) {
        dibujarPastillaSuperior(g, 'ERROR 2 DE 3', [
          { txt: 'EXCESO DE', col: '#ffffff' },
          { txt: 'NUTRIENTES', col: '#ff9c6e' },
        ], '#ff9c6e', ctx.entre(t, ESCENAS[2].ini, ESCENAS[2].ini + 0.35));
      } else if (t < ESCENAS[3].fin) {
        dibujarPastillaSuperior(g, 'ERROR 3 DE 3', [
          { txt: 'NO CONTROLAR', col: '#ffffff' },
          { txt: 'EL pH', col: '#ff9c6e' },
        ], '#ff9c6e', ctx.entre(t, ESCENAS[3].ini, ESCENAS[3].ini + 0.35));
      } else if (t < CORTE_EBOOK) {
        dibujarPastillaSuperior(g, 'ASÍ SE VE TU HUERTO', [
          { txt: 'TODO EN ORDEN,', col: '#ffffff' },
          { txt: 'PASO A PASO', col: VERDE_CLARO },
        ], VERDE_CLARO, ctx.entre(t, ESCENAS[4].ini, ESCENAS[4].ini + 0.35));
      } else {
        dibujarCTA(g, t);
      }

      // Flash suave sutil en cada transición rápida (estilo Reels)
      [ESCENAS[1].ini, ESCENAS[2].ini, ESCENAS[3].ini, ESCENAS[4].ini, CORTE_EBOOK].forEach(corte => {
        const d = Math.abs(t - corte);
        if (d < 0.14) {
          g.save();
          g.fillStyle = `rgba(210, 245, 220, ${(1 - d / 0.14) * 0.22})`;
          g.fillRect(0, 0, ctx.ancho, ctx.alto);
          g.restore();
        }
      });

      // Subtítulos grandes, nítidos y perfectamente sincronizados con la voz
      dibujarSubtitulos(g, t);
    },
  };
}
