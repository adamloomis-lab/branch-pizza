// One-off tool: cuts the shop's real pizza photos into perfectly round pies.
// Each crust was traced by eye; the warp maps that outline onto a circle.
// Needs sharp:  npx -p sharp node scripts/cut-pies.mjs public/images/pies

import sharp from 'sharp'
import { mkdirSync } from 'node:fs'
const SRC = 'public/images/',
  OUT = process.argv[2] ?? 'public/images/pies'
mkdirSync(OUT, { recursive: true })
const P = {
  'old-world': [
    'pepperoni-cup-rack',
    [
      [650, 318],
      [760, 332],
      [880, 372],
      [950, 445],
      [985, 520],
      [997, 620],
      [998, 760],
      [997, 880],
      [970, 955],
      [900, 1045],
      [800, 1135],
      [690, 1215],
      [580, 1265],
      [480, 1290],
      [390, 1288],
      [290, 1258],
      [195, 1205],
      [115, 1130],
      [72, 1050],
      [32, 940],
      [22, 830],
      [38, 740],
      [88, 630],
      [158, 520],
      [255, 430],
      [382, 368],
      [520, 332],
    ],
  ],
  'chicken-bacon-ranch': [
    'white-bacon-pizza',
    [
      [420, 308],
      [560, 320],
      [680, 357],
      [788, 412],
      [868, 492],
      [938, 582],
      [976, 670],
      [984, 760],
      [972, 860],
      [938, 945],
      [880, 1028],
      [780, 1095],
      [680, 1145],
      [560, 1176],
      [440, 1177],
      [330, 1150],
      [232, 1102],
      [152, 1046],
      [92, 982],
      [44, 900],
      [12, 820],
      [2, 700],
      [4, 600],
      [27, 522],
      [82, 444],
      [172, 378],
      [282, 328],
    ],
  ],
  potato: [
    'bacon-cheddar-bar',
    [
      [380, 460],
      [500, 470],
      [600, 497],
      [700, 547],
      [788, 612],
      [858, 687],
      [903, 772],
      [925, 870],
      [920, 958],
      [888, 1036],
      [828, 1105],
      [748, 1170],
      [658, 1215],
      [560, 1236],
      [440, 1238],
      [332, 1210],
      [232, 1165],
      [152, 1110],
      [90, 1050],
      [44, 978],
      [12, 900],
      [2, 800],
      [8, 712],
      [43, 632],
      [103, 558],
      [182, 503],
      [282, 470],
    ],
  ],
  'pepperoni-pineapple': [
    'pepperoni-pineapple',
    [
      [430, 401],
      [540, 408],
      [648, 443],
      [737, 498],
      [797, 567],
      [837, 650],
      [854, 740],
      [847, 830],
      [817, 908],
      [757, 982],
      [688, 1027],
      [600, 1054],
      [510, 1064],
      [420, 1046],
      [332, 1016],
      [263, 982],
      [203, 928],
      [158, 868],
      [129, 800],
      [122, 720],
      [129, 640],
      [158, 562],
      [208, 503],
      [272, 453],
      [352, 415],
    ],
  ],
  'bbq-chicken-pickle': [
    'bbq-chicken-pickle',
    [
      [400, 60],
      [520, 60],
      [650, 78],
      [758, 118],
      [848, 173],
      [917, 243],
      [962, 322],
      [987, 410],
      [993, 500],
      [986, 588],
      [961, 658],
      [917, 717],
      [868, 766],
      [798, 800],
      [690, 806],
      [500, 810],
      [350, 806],
      [252, 800],
      [193, 776],
      [133, 722],
      [74, 648],
      [39, 588],
      [14, 510],
      [8, 420],
      [24, 342],
      [54, 262],
      [104, 193],
      [173, 133],
      [272, 88],
    ],
  ],
  pepperoni: [
    'classic-pepperoni',
    [
      [550, 415],
      [680, 443],
      [788, 498],
      [877, 572],
      [946, 652],
      [985, 730],
      [996, 830],
      [985, 928],
      [946, 1006],
      [886, 1085],
      [817, 1145],
      [718, 1185],
      [600, 1206],
      [500, 1205],
      [402, 1187],
      [303, 1160],
      [224, 1106],
      [164, 1051],
      [104, 968],
      [67, 888],
      [45, 790],
      [50, 700],
      [74, 622],
      [123, 553],
      [203, 493],
      [312, 443],
      [430, 423],
    ],
  ],
}
const N = 1200
for (const [id, [f, pts]] of Object.entries(P)) {
  const { data, info } = await sharp(SRC + f + '.webp')
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })
  const W = info.width,
    H = info.height,
    k = W / 1000
  const p = pts.map(([x, y]) => [x * k, y * k])
  const cx = (Math.min(...p.map((a) => a[0])) + Math.max(...p.map((a) => a[0]))) / 2,
    cy = (Math.min(...p.map((a) => a[1])) + Math.max(...p.map((a) => a[1]))) / 2
  const pol = p
    .map(([x, y]) => [Math.atan2(y - cy, x - cx), Math.hypot(x - cx, y - cy)])
    .sort((a, b) => a[0] - b[0])
  const L = 720,
    tab = new Float64Array(L)
  for (let i = 0; i < L; i++) {
    const a = -Math.PI + (i / L) * 2 * Math.PI
    let j = pol.findIndex((q) => q[0] > a)
    if (j < 0) j = 0
    const q1 = pol[j],
      q0 = pol[(j - 1 + pol.length) % pol.length]
    let d = q1[0] - q0[0]
    if (d <= 0) d += 2 * Math.PI
    let t = a - q0[0]
    if (t < 0) t += 2 * Math.PI
    tab[i] = q0[1] + ((q1[1] - q0[1]) * t) / d
  }
  const sm = new Float64Array(L)
  for (let i = 0; i < L; i++) {
    let s = 0,
      w = 0
    for (let d = -14; d <= 14; d++) {
      const g = Math.exp((-d * d) / 98)
      s += g * tab[(i + d + L) % L]
      w += g
    }
    sm[i] = (s / w) * 0.992
  }
  const out = Buffer.alloc(N * N * 3)
  const px = (x, y, c) =>
    data[(Math.max(0, Math.min(H - 1, y)) * W + Math.max(0, Math.min(W - 1, x))) * 3 + c]
  for (let v = 0; v < N; v++)
    for (let u = 0; u < N; u++) {
      let dx = ((u + 0.5) / N) * 2 - 1,
        dy = ((v + 0.5) / N) * 2 - 1,
        r = Math.min(1.0, Math.hypot(dx, dy)),
        a = Math.atan2(dy, dx)
      const fi = ((a + Math.PI) / (2 * Math.PI)) * L,
        i0 = Math.floor(fi) % L,
        ft = fi - Math.floor(fi),
        R = sm[i0] * (1 - ft) + sm[(i0 + 1) % L] * ft
      const x = cx + Math.cos(a) * r * R - 0.5,
        y = cy + Math.sin(a) * r * R - 0.5,
        x0 = Math.floor(x),
        y0 = Math.floor(y),
        fx = x - x0,
        fy = y - y0
      for (let c = 0; c < 3; c++)
        out[(v * N + u) * 3 + c] =
          px(x0, y0, c) * (1 - fx) * (1 - fy) +
          px(x0 + 1, y0, c) * fx * (1 - fy) +
          px(x0, y0 + 1, c) * (1 - fx) * fy +
          px(x0 + 1, y0 + 1, c) * fx * fy
    }
  const im = () => sharp(out, { raw: { width: N, height: N, channels: 3 } }).modulate({ saturation: 1.06 })
  for (const s of [480, 800, 1200])
    await im()
      .resize(s, s, { kernel: 'lanczos3' })
      .sharpen({ sigma: 0.6 })
      .webp({ quality: s === 1200 ? 74 : 76 })
      .toFile(`${OUT}/${id}-${s}.webp`)
}
