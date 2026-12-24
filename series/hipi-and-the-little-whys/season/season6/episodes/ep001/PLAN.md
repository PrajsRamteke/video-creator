# Low-cost production plan • Runaway Snowman!

**Target new spending on software, assets, voice APIs and cloud renders is zero.** Use the Mac already available. Electricity, creative labour and any metered coding assistant time are separate costs. The biggest savings come from fixing the look in two short clips and reusing the same character rigs, set and voices for the rest of the season.

## What the Mac can use

| Observed on the project Mac | Decision |
|---|---|
| Apple M1 Pro, 8 performance and 2 efficiency CPU cores, 16 GPU cores, Metal support | Start with a single GPU-backed WebGL2 renderer. Measure the actual backend. |
| 16 GiB unified memory | Generate voice takes, close the model process, then run one browser and encoder. Watch memory pressure and swap. |
| macOS 27.2.1 arm64, about 45 GiB free at inspection | Check free space again each session. Aim for 10 GiB or less for working files and keep at least 15 GiB free. |
| Three.js 0.183.2, Puppeteer Core 24.43.1, local Chrome, Node 24.22.1 and npm 11.19.1 | Use the dependencies under the repository’s `engine/snake3d`. Make an isolated landscape renderer here. |
| FFmpeg and FFprobe 9.0.2, libx264 and h264_videotoolbox encoders | Try hardware encoding on drafts. Check the final x264 encode against the source for fine lines and gradients. |
| Existing Season 5 synthetic voice samples and Python pipeline | Test two speaking roles and a short line from Mimi before generating the rest. Check local model availability. |
| Blender absent from PATH and standard app location at inspection | Start with Three.js. If face sculpting or shoulder deformation proves difficult, use Blender as an optional offline modelling step and export one rigged GLB per actor. |

### Preflight

Run these read-only checks from the repository root. An extracted copy can use the budget check in the README and the locally available tools. With a standalone copy, the animation agent can set up its own local dependencies instead of relying on the repository paths.

```sh
df -h .
node --version
ffmpeg -version | head -1
ffprobe -version | head -1
ffmpeg -hide_banner -encoders | grep -E 'libx264|h264_videotoolbox| aac '
node -e "for (const p of ['three','puppeteer-core']) console.log(p,require('./engine/snake3d/node_modules/'+p+'/package.json').version)"
test -x "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" && echo "Chrome found"
node series/hipi-and-the-little-whys/season/season6/episodes/ep001/budget.mjs
```

The renderer still needs to be built. The agent should add a documented entry point for each stage in `BUILD.md`. Keep the old engines and seasons unchanged.

## Build in this order

| Stage | Smallest useful output | Decision before spending more time |
|---|---|---|
| 1. Find the look | Frame 270 with the full chase and frame 2970 with Buddy and Hipi. Build a single slope, one daylight setup, actor rigs and only props visible in these shots. | Compare to both images side by side. Correct head proportions, eyes, outline thickness, hand contact and warm rim first. |
| 2. Test motion | Render the two six-second clips with their lines, footfalls, scarf, breath and music. 360 frames combined at delivery settings. | Check them in motion. If a face changes shape, a paw skates or wool shimmers, repair the rig, contact or material and repeat those seconds. Measure the accepted render. |
| 3. Lock story and timing | Build the camera, green daisy mat, cap and book. Reuse the same set. Record one take per remaining line. Assemble a 960×540 cut with all camera changes and temporary audio. | Watch once without sound for clarity and once with sound for emotion. A child should see why the mat works before the word “friction”. Verify the three photos. |
| 4. Finish reusable assets | Complete visemes, brows and cloth controls. Add the original music, effects, corrected takes and 48 kHz mix. Save each voice take by line ID. | Lock dialogue timing and the shot list. Keep an edit list of only the shots that changed. |
| 5. Render locally | Stream to FFmpeg at 1080p30. Render blocks separately or group adjacent shots into 12–30 second chunks at clean cuts. Save checksums, frame ranges and elapsed time. | Confirm the first encoded segment matches the proof. Resume from the last verified chunk if interrupted. |
| 6. Deliver | Join matching compressed picture chunks, mux continuous audio, create SRT captions, compare hero frames, decode and watch the whole master. | Keep the source, final mix, caption file, checks and master. Reuse the rig library and render tools on the next episode. |

Use the existing cover for design guidance. Building matching shape, texture, lighting and movement takes artist time. A higher bitrate can prevent compression damage once those details exist. It cannot create them.

## Calculate the cost

Time the accepted two clips from the first frame through the encoder closing. Add their elapsed seconds. Use the same renderer, resolution and final codec for both. Exclude human revisions, installation and speech generation from this timing. Together they represent 12 seconds of finished picture, or 1/30 of the episode.

```sh
node budget.mjs 180
node budget.mjs 180 40 8 24
```

The numbers above are **illustrations only**. The second command assumes 180 seconds for the two clips together, 40 watts average wall power for the whole setup, 8 currency units per kWh and 24 MiB of combined encoded picture. Substitute actual measurements. If wattage or the tariff is unknown, use only the first argument. A plug-in energy meter can measure average wall draw. Use the rate from the relevant electricity bill.

- One picture pass takes about the combined proof time × 30. The example gives 90 minutes. Allowing 25% for rerenders gives about 113 minutes.
- Electricity is average watts ÷ 1,000 × hours × price per kWh. The example uses 0.075 kWh and costs ₹0.60 if the tariff is ₹8/kWh. This covers the example picture render and its rerender allowance only.
- Estimated picture storage in MiB is the two video-only file sizes added together × 30. Keep space for both chunks and the joined master. The script adds a provisional 3 GiB for other working files. Model downloads and caches would be extra.
- For a better forecast after the draft, time one calm scene, one experiment and one chase. Multiply each measured seconds per frame by the actual number of frames in that class, then add the three totals. Update the estimate if settings change.

| Measured speed including capture and encode | One complete picture pass | With 25% extra frames |
|---|---|---|
| 1 fps | 3 h | 3 h 45 min |
| 2 fps | 1 h 30 min | 1 h 52 min 30 s |
| 5 fps | 36 min | 45 min |
| 10 fps | 18 min | 22 min 30 s |

These are arithmetic scenarios. No actual animation benchmark has been run. Budget creative work separately. If using a metered assistant, limit the first job to the proofs, reuse code and provide only the changed shot IDs and relevant frames for subsequent fixes.

## When a test fails

| Symptom | First low-cost fix |
|---|---|
| Looks like a plastic toy | Compare a cropped eye, muzzle and sweater against the art. Improve the curves, add painted colour variation, taper the outline and separate the warm rim from the cool fill. |
| Still looks right, motion feels stiff | Fix eye leads, compression before movement, ankle planting, drag in ears and a final settle. Check at half speed. |
| Fine detail sparkles in motion | Stabilise texture coordinates, mipmaps, line widths and shadow bounds. Supersample only hard shots if measured time permits. |
| Browser falls back to software | Verify the WebGL renderer, try local hardware-accelerated Chrome, and measure again before simplifying art. |
| Memory pressure rises | Close the speech model, cap queued frames, reuse render targets and release shot-specific data. Reduce distant geometry and texture sizes. |
| Disk space drops quickly | Stop before the reserve is crossed. Stream directly to compressed chunks. Uncompressed 1080p RGBA for this film is about 83.4 GiB. Identify and retain accepted shots. |
| A line changes late | Regenerate the affected take, visemes and caption. Rebuild only dependent picture ranges and remux the continuous mix. |

**Finish criterion** — the final encoded chase and quiet shot still match the accepted moving proofs, the cap and sled behave consistently, all voices are clear, and all four faces make it into the photograph.
