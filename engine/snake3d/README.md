# Snake Studio

Open [the offline 3D viewer](../../reels/004-ramesh/output/studio.html) in Chrome. Scrub to a pose, drag to orbit, then use **Get camera settings** for a camera you can paste into the shot file. The viewer covers the animated section. The MP4 includes the original live-action ending.

## Render from the repository root

Use Node 24, FFmpeg with ffprobe and local Chrome. For a fresh checkout run `npm ci` in the root and `npm ci --prefix engine/snake3d`. Set CHROME to the executable path outside macOS.

```sh
npm run snake3d -- reels/004-ramesh --sheet
npm run snake3d -- reels/004-ramesh --at=5.65
npm run snake3d -- reels/004-ramesh --draft
npm run snake3d -- reels/004-ramesh --viewer
npm run snake3d -- reels/004-ramesh
```

## Make another reel

1. Copy only `film.js` and `reel.json` into a new reel folder and place its vertical constant-frame-rate MP4 there as `source.mp4`. Use a source with AAC audio. Set fps to match and cut to the zero-based first live frame, or the full frame count to animate everything.
2. Enter dialogue intervals in seconds as `["dad",start,end]` or `["son",start,end]`. The renderer measures each interval separately and drives the talking mouth from the volume. Choose review times for the contact sheet.
3. Edit `direct(t,talk)` in the new film.js. It returns day, cam, dad and son. Time is in seconds, angles in radians, positive Y up, positive Z toward camera. Place an actor with xyz and yaw, bend the neck with offset and aim its head with turn, nod and tilt. Set open from `talk('son',t)` or keyframe it. Blink, wide, anger, smile, purse, arch, lookX and lookY control expressions. Each hand takes at, rot, curl and point. The son also supports school, pencil and show for his report. The camera takes eye, at, fov and optional focus, aperture and exposure.
4. Render the new folder with the same commands. Review stills go to build. The final 1080 × 1920 MP4 and optional standalone viewer go to output. Keep the shot file for future revisions.

The shared procedural rigs live in cast.js and face.js, the study in home.js, materials in kit.js and camera rendering in stage.js. No asset service is needed.
