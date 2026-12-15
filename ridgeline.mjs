// Run with node ridgeline.mjs from the repository root.
// Each group covers 7 days, Sunday to Saturday, starting 14 December 2025.
// The front and distant hills are scenery. Only the middle ridge encodes data.
import { writeFileSync } from 'node:fs'

const weeks = [
  0, 3, 0, 0, 0, 42, 26, 23, 21, 9, 5, 80, 20,
  7, 15, 79, 74, 9, 7, 7, 54, 7, 7, 7, 17, 17,
  15, 15, 50, 75, 26, 23, 27, 12, 7, 9, 16, 23, 102,
  13, 7, 7, 7, 8, 7, 22, 31, 29, 7, 8, 6, 19
]

let seed = 717317
const random = n => {
  seed = seed * 16807 % 2147483647
  return Math.floor(n * seed / 2147483647)
}
const width = 416, height = 104
const parts = []
const add = line => parts.push(line)
const bar = (x, y, w = 1, h = 1) => `M${x} ${y}h${w}v${h}h-${w}Z`
const path = (fill, d, attrs = '') => {
  if (d) add(`<path fill="${fill}" d="${d}"${attrs}/>`)
}

add(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 416 104" width="1248" height="312" role="img" aria-labelledby="name description">
<title id="name">Aryan Bharat Kumar</title>
<desc id="description">GitHub activity from 14 December 2025 to 12 December 2026. Each week sets the height of the purple mountain ridge. The tallest peak is 102 contributions in the week of 6 September.</desc>
<defs>
  <linearGradient id="sky" x2="0" y2="1">
    <stop stop-color="#131638"/><stop offset=".29" stop-color="#37336c"/>
    <stop offset=".54" stop-color="#96609b"/><stop offset=".73" stop-color="#fc917d"/>
    <stop offset=".86" stop-color="#ffcd93"/>
  </linearGradient>
  <radialGradient id="light" cx=".79" cy=".54" r=".43" gradientTransform="translate(0 -.49) scale(1 1.9)">
    <stop stop-color="#ffba76" stop-opacity=".9"/><stop offset="1" stop-color="#ee718e" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="rock" x2="0" y2="1">
    <stop stop-color="#765087"/><stop offset="1" stop-color="#2a2858"/>
  </linearGradient>
  <clipPath id="frame"><rect width="416" height="104" rx="4"/></clipPath>
</defs>
<style>
@media (prefers-reduced-motion:no-preference) {
  .stars { animation: glint 4s ease-in-out infinite alternate }
  .late { animation-delay: -3s }
  @keyframes glint { from { opacity:.32 } to { opacity:1 } }
}
</style>
<g clip-path="url(#frame)">
<rect width="416" height="104" fill="url(#sky)"/>
<rect width="416" height="104" fill="url(#light)"/>
<g shape-rendering="crispEdges">`)

// Sparse starlight, leaving space for the hand-lettered title.
for (let i = 0; i < 3; i++) {
  let dots = ''
  for (let j = 0; j < 36; j++) {
    const x = random(width), y = random(41)
    if (x < 237 && y > 13 && y < 39) continue
    dots += bar(x,y)
  }
  path(['#8173ac','#ffdbbf','#bdb7ef'][i], dots,
    ['', ' class="stars"', ' class="stars late"'][i])
}
for (const [x,y] of [[17,10],[144,44],[204,10],[260,21],[365,13],[397,31]]) {
  path('#fff1cf',bar(x-1,y,3)+bar(x,y-1)+bar(x,y+1),' class="stars"')
}

// Draw the sun and its broken horizon stripes on the pixel grid.
let sun = ''
for (let dy = -15; dy <= 15; dy++) {
  if ([6,10,13].includes(dy)) continue
  const r = Math.round(Math.sqrt(239 - dy*dy))
  sun += bar(332-r,52+dy,r*2+1)
}
path('#ffebae',sun)
for (const [x,y,w] of [[0,56,60],[161,49,42],[186,52,66],[233,44,33],[289,63,62],[358,46,58],[373,49,48],[75,58,19]]) {
  const a = Math.floor(w/3)
  path('#ffb598',bar(x,y,w)+bar(x+a,y-1,a)+bar(x+a+4,y-2,a-7>0?a-7:1),' opacity=".48"')
}

// Make a stepped silhouette from samples at known x coordinates.
function profile(points) {
  return Array.from({length:width}, (_, x) => {
    const i = points.findIndex(p => p[0] > x)
    if (i === 0) return points[0][1]
    if (i < 0) return points.at(-1)[1]
    const [a,b] = points[i-1], [c,d] = points[i]
    return Math.round(b + (x-a)*(d-b)/(c-a))
  })
}
function hill(ys, color) {
  let d = `M0 ${height}V${ys[0]}`
  for (let x=1; x<width; x++) {
    if (ys[x] !== ys[x-1]) d += `H${x}V${ys[x]}`
  }
  path(color, d+`H${width}V${height}Z`)
}
const far = profile([[0,48],[24,67],[46,60],[65,71],[80,69],[114,54],
  [148,77],[169,66],[180,69],[204,60],[224,73],[268,56],[281,65],
  [294,56],[320,77],[349,63],[361,68],[388,51],[416,63]])
hill(far.map(y => y + random(3)-1),'#ae6896')

// One sample every eight pixels. Height above the baseline is linear.
const ridge = profile(weeks.map((n,i) => [4 + 8*i, Math.round(83 - n*.43)]))
hill(ridge,'url(#rock)')
let lit = '', snow = '', shadow = ''
for (let x=1; x<width-1; x++) {
  const y = ridge[x], slope = ridge[x+1] - ridge[x-1]
  if (y >= 79 || slope === 0) continue
  const facingSun = x < 332 ? slope > 0 : slope < 0
  const size = 1 + random(Math.max(1,Math.floor((82-y)/2)))
  if (facingSun) lit += bar(x,y,1,size)
  else shadow += bar(x,y,1,size)
  if (y < 54) snow += bar(x,y,1,facingSun ? 3+random(6) : 1+random(3))
}
path('#b86994',lit)
path('#40336c',shadow)
path('#ffc9ac',snow)

// The foreground slopes frame a small cabin with lit windows.
function pines(ground, color, count, minHeight, variance) {
  let forest = ''
  for (let i=0; i<count; i++) {
    const x=random(width), h=minHeight+random(variance)
    const y=ground[x]-h+2
    forest += bar(x,y,1,h)
    for (let j=2; j<h-1; j++) {
      const r = Math.floor(j*.23 + (j%4)*.42)
      if (r) forest += bar(x-r,y+j,r*2+1)
    }
  }
  path(color,forest)
}
const woods = profile([[0,66],[38,83],[81,90],[109,86],[177,93],[213,84],
  [248,90],[267,86],[299,92],[349,85],[378,81],[416,67]])
hill(woods,'#262452')
pines(woods,'#262452',155,3,6)
const near = profile([[0,80],[32,86],[73,97],[120,101],[173,98],[202,104],
  [257,99],[324,95],[355,88],[381,88],[416,80]])
hill(near,'#121630')
for (const [x,h] of [[1,37],[9,25],[18,29],[28,16],[40,12],[49,14],[68,7],
                      [318,9],[337,11],[344,18],[351,12],[389,16],[399,25],[410,36],[415,28]]) {
  let tree = bar(x,near[x]-h,1,h)
  for(let j=3;j<h-2;j++) {
    const r = Math.floor(j*.22 + j%5*.55)
    tree += bar(x-r,near[x]-h+j,r*2+1)
  }
  path('#121630',tree)
}
path('#121630', 'M357 88V79H354L363 70H377L386 79H383V88Z'+bar(376,69,3,6))
path('#ed886a','M358 87V79L363 74L368 79V87Z')
path('#623556',bar(368,79,14,8)+bar(362,82,3,5))
path('#ffde8c',bar(362,78,2,2)+bar(371,81,3,3)+bar(377,81,3,3))
path('#ffaf82','M354 79L363 70H376V71H363L355 79Z')
path('#ffd0a6',bar(377,66,2)+bar(378,64,3)+bar(380,62,4)+bar(384,60,3),' opacity=".6"')

// A small, custom bitmap alphabet avoids font dependencies.
const glyphs = {
  A:[14,17,17,31,17,17,17], B:[30,17,17,30,17,17,30], K:[17,18,20,24,20,18,17],
  a:[0,0,14,1,15,17,15], h:[16,16,30,17,17,17,17], m:[0,0,26,21,21,21,21],
  n:[0,0,30,17,17,17,17], r:[0,0,22,25,16,16,16], t:[8,8,30,8,8,9,6],
  u:[0,0,17,17,17,17,15], y:[0,0,17,17,17,15,1,17,14]
}
let letters = '', cursor = 0
for (const ch of 'Aryan Bharat Kumar') {
  if (ch === ' ') { cursor += 4; continue }
  glyphs[ch].forEach((bits, y) => {
    for (const run of bits.toString(2).padStart(5,'0').matchAll(/1+/g))
      letters += bar(cursor+run.index,y,run[0].length)
  })
  cursor += 6
}
add('<g transform="translate(20 20) scale(2)">')
path('#2b204a',letters,' transform="translate(0 1)"')
path('#fff6db',letters)
add('</g></g></g></svg>')
writeFileSync('ridgeline.svg', parts.join('\n')+'\n')
