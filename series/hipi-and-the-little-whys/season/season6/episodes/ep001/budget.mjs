// Local only. Inputs are measurements from the finished proof renders.
import {readFileSync, statfsSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'

const base = fileURLToPath(new URL('.', import.meta.url))
const film = JSON.parse(readFileSync(base + 'timeline.json', 'utf8'))
const {shots, fps, frameCount, durationSeconds} = film
let end = 0, n = 0
const unique = new Set()
for (const shot of shots) {
  assert.equal(shot.start, end, shot.id + ' has a gap or overlap')
  assert(shot.end > shot.start && Number.isInteger(shot.end * fps))
  let prev = -1
  for (const line of shot.dialog) {
    assert(line.time >= shot.start && line.time < shot.end && line.time > prev, line.id)
    assert.equal(line.frame, Math.round(line.time * fps))
    assert(line.shot === shot.id && !unique.has(line.id) && line.words.trim())
    assert(['Hipi','Buddy','Mimi'].includes(line.speaker))
    prev = line.time
    unique.add(line.id)
    n++
  }
  end = shot.end
}
assert.equal(end, durationSeconds)
assert.equal(end * fps, frameCount)
assert.equal(n, 105)
assert.equal(shots.length, 61)
const fs = statfsSync(base)
const gib = 2 ** 30, free = fs.bavail * fs.bsize / gib
console.log(`Timing OK • ${shots.length} blocks, ${n} lines, ${frameCount} frames, ${durationSeconds}s`)
console.log(`Free now ${free.toFixed(1)} GiB • raw RGBA frames would use ${(1920*1080*4*frameCount/gib).toFixed(1)} GiB`)
if (free < 25) console.log('Storage warning. Recheck scratch space and preserve a 15 GiB reserve.')
const args = process.argv.slice(2).map(Number)
if (!args.length) {
  console.log('For an estimate supply the seconds to render both six-second proofs combined, then optionally watts, price per kWh and combined proof video size in MiB.')
  console.log('node budget.mjs SECONDS [WATTS PRICE_PER_KWH [MIB]]')
} else {
  if (![1,3,4].includes(args.length) || args.some(x => !Number.isFinite(x) || x < 0) || !args[0]) throw Error('Use 1, 3 or 4 numeric arguments. Render seconds must be positive.')
  const [sec, watts, price, size] = args
  const proofFrames = 12 * fps
  const hours = frameCount / proofFrames * sec / 3600
  console.log(`Measured throughput ${(proofFrames/sec).toFixed(2)} fps • one picture pass ~${hours.toFixed(2)} h • with 25% rerenders ~${(hours*1.25).toFixed(2)} h`)
  if (price !== undefined) console.log(`Electricity for picture including rerenders ~${(hours*1.25*watts/1000).toFixed(3)} kWh • cost ~${(hours*1.25*watts*price/1000).toFixed(2)} in your rate currency`)
  if (size !== undefined) {
    const video = size / 1024 * frameCount / proofFrames
    const working = video * 2 + 3
    console.log(`Picture stream ~${video.toFixed(2)} GiB • chunks plus final and 3 GiB allowance ~${working.toFixed(2)} GiB`)
    if (working > Math.min(10,free-15)) console.log('Exceeds the working budget. Recheck real disk demand before rendering.')
  }
  console.log('Rough estimates only. Excludes setup, modelling, voices, editing, review, model caches and other workloads.')
}
