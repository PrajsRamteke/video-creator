# Build Hipi and the Little Whys • S06E01 • Runaway Snowman!

You are the director, character animator, technical artist, sound designer and finishing editor for Tiny Wiggle TV. Work in the supplied episode folder. Implement and run the production locally. Deliver a finished six-minute animated film, reproducible source, sound and captions. Keep the story and all spoken lines below. The audience is children aged 3–7 watching with their families. Make them laugh at the tail, feel the empty space beside Buttons and discover the answer with their own eyes.

**Match the finish of the supplied thumbnail throughout the moving picture.** Open the two images below at full size before making models. They define two moments of the film. Treat the original PNG as a painted design target. Build actual dimensional sets and deforming character rigs. A resolution setting cannot establish a visual match. Prove the look with frames from the running scene, including the encoded moving picture.

![Chase target at 00:09](output/thumbnail.png)

![Acting target at 01:39](references/quiet-moment.png)

## Start here

1. Inspect this folder, its references and available local tools. Preserve all supplied files and previous seasons. If you have the whole repository, the episode lives under `series/hipi-and-the-little-whys/season/season6/episodes/ep001/`. Keep new code in `src/`, intermediates in `build/` and finished work in `output/` here. For a standalone copy, start in the extracted folder.
2. Read this entire brief including the screenplay. `timeline.json` mirrors the 61 timed blocks and 105 spoken lines with unique IDs. Generate your shot and voice data from it. If absent, parse the screenplay below. Every time is absolute. The frames are numbered 0 through 10,799 at exactly 30 fps. A block ends just before the next begins. One block may contain several shots. Use the specified actions to motivate the cuts.
3. Build the two proof shots below first. Inspect and improve them before committing to long renders. Then complete the film in stages without waiting for routine approvals. If the current assignment is explicitly limited to a proof, deliver just that proof and the reusable setup. Never buy credits, use a hosted render service, import stock models or music, upload voice samples or publish anything. Everything creative is original.
4. Use a stylized 3D pipeline with painted shading, dark linework, soft bounced light and hand-directed expressions. Avoid flat puppet layers, cutout limbs, constant bouncing, face textures that always point at the viewer, unlit primitives, sticker mouths, pan-and-zoom stills, image warping and generated frame interpolation. Neither reference belongs in the film as a plate or texture. The instant prints must come from the virtual camera at their shutter frames.

## Two shots that decide whether to render

**A • 00:06–00:12, frames 180–359.** Deliver a six-second full-resolution tracking shot. Frame 270 at 00:09 is the thumbnail without lettering, accents or graphic shadow. Fill the type area with the continuing sky, trees and mountains. Camera tracks right, slightly ahead of the sled, looking back across its path. At 00:06 see a boot punch through soft snow, at 00:07.4 the goggle highlights roll, at 00:08.5 Hipi commits to the reach, at 00:09 the group hits the pose, at 00:09.5 the scarf slips past the fingertips, at 00:11.6 a fan of powder motivates the low cut. Animate right through the key pose.

| Anchor in the 16:9 frame | Approximate screen position from top left | What must read |
|---|---|---|
| Mimi | x 10%, y 46% | Teal frames and small teal camera, separate from Buddy |
| Buddy | x 29%, y 47% | Amber eyes aimed right, flying dark ear, green knit |
| Hipi | x 50%, y 38% | Largest face, glossy goggles, two teeth, reaching hand below eye line |
| Buttons | x 82%, y 51% | Closed happy arcs, knit cap, carrot and complete coal smile |
| Sled | x 59–98%, y 72–96% | Red spiral nose, snow on slats, visible underside and contact |
| Sun | x 83%, y 20% | Honey light from behind, soft peach cloud edge |

Use these as framing guides within about three percent of frame width or height. Match relative scale as well. Leave air between the hand and scarf, a readable dark edge on the snowman against snow and space for the sled to travel. Only snow crosses the closest plane. Preserve clear framing on adjacent strides.

**B • 01:36–01:42, frames 2880–3059.** Render the acting two-shot with the actual line and synced mouth. Frame 2970 at 01:39 should feel like the close-up reference. Buddy fills the left half, looking at the back of the print. Hipi kneels on the right. The lavender hand compresses the green knit and stays attached as Buddy breathes. Show the weight settling before the ears finish dropping. Time the lower lid, breath and little thumb squeeze around “face”. Hipi listens. The mouth may differ from the still on a spoken syllable. Preserve that performance. Keep all backgrounds alive but quiet.

**Review both proofs.** Export unedited PNGs at those exact frames, three neighbouring poses on either side and a side-by-side sheet with the art. Play both encoded clips at normal speed and half speed with sound. Compare the faces, silhouettes, eye focus, edges, separation, texture, warm rim, cool shadow, snow depth, highlights and the energy or stillness of the acting. View at 100% and 320 px wide. A pleasing still with sliding feet, flickering outlines or wandering eyes fails. Identify the largest visible difference, fix its cause in the reusable model, material, motion or lighting and rerender the same range. Keep the before and after. Carry these materials, rigs and lighting into every other shot. If the proof still materially misses the target after practical revisions, report the specific gap and show the best real clip before using hours on the full export. Never claim parity from an image prompt alone.

## Production on this Mac

The target machine was inspected locally. MacBook Pro MacBookPro18,1, Apple M1 Pro, 10 CPU cores (8 performance, 2 efficiency), 16 GPU cores with Metal support, 16 GiB unified memory, macOS 27.2.1 arm64. About 45 GiB available on a 460 GiB volume at inspection. Recheck storage and available tools before running. Reserve 15 GiB free and aim to keep episode scratch below 10 GiB. The CPU and GPU share the memory pool.

- Use Three.js 0.183.2 with WebGL2 as the first choice. Node 24.22.1, npm 11.19.1, Puppeteer Core 24.43.1, local Chrome, FFmpeg and FFprobe 9.0.2 were present. Blender was not found. If already available elsewhere, Blender can sculpt, weight and export original rigged GLBs for the same renderer. Keep one master pipeline. Use Blender Eevee as an alternative only if a measured proof warrants a switch.
- In the repository inspect `engine/snake3d/package.json`, its installed modules and `render.mjs` for launching and piping frames. Resolve packages relative to that package, for example via Node’s createRequire with its absolute package.json path. Serve only the required modules and assets on loopback. Use your own horizontal scene, timing and camera. Its existing renderer expects vertical reels and input footage. In a standalone build use a local package with the same pinned dependencies if needed. Prefer the supplied Chrome installation at `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`.
- Start one browser, one page, one renderer and one encoder. Confirm the active renderer at runtime and record the GPU string, capture throughput and memory pressure. Metal support on the machine does not guarantee accelerated browser rendering. If the renderer is software, inspect the browser configuration and retry a GPU-backed context before deciding on a slower path. Avoid copying fallback flags blindly.
- Build a deterministic `renderFrame(i)` using seconds = i / 30. Seek all controls, seeded particle births, cloth, lens, props and visemes from that time. Bake secondary motion or restore checkpoints before random access. Test a frame both by seeking and by playing through. Render once at pixel ratio 1 and explicit dimensions. No variable wall-clock step or screen recording.
- Work at 960×540 for blocking, 1920×1080 for proofs and final delivery. Try a single 2048 shadow map, one key, inexpensive fill, a soft contact pass, 1K reusable texture maps and 2K only where the closest shot earns it. Start with fewer than 250 visible draw calls and 400k visible triangles as profiling guides. Measure first. Instance pines and snow, batch cabins, cull the far side of the hill and bake distant lighting. Keep model inference and graphics rendering in separate processes at separate times. Reduce background expense before touching faces or output resolution.
- Pipe lossless frames to FFmpeg with backpressure. Keep only selected stills and compressed video chunks, each starting at a cut with a keyframe. Use identical stream settings for all chunks and join without another lossy encode. Validate frame counts before marking a chunk complete. Resume only if inputs, dependencies and settings still match its stored hash. Run audio as one continuous timeline. Recheck remaining disk space regularly. The README and plan include a budget method.

## Art direction and animation

Use `references/season5-finale.png` for continuity. The new cover owns the daylight colours, poses and winter wardrobe. This morning follows the snowy finale. Last night the friends thought the flakes looked like falling stars. “Last night’s stars” is Buddy’s affectionate name for the snow. The family has filled one Big Book of Whys. Today it gets a second volume.

### Build a cast that can act in close-up

Sculpt the muzzle, skull, cheeks, brow ridge and jaw as integrated curved forms. Check the silhouettes from the front, both three-quarter angles and the side before animation. Keep the far eye partially occluded on a turn. Use a weighted skeleton with planted feet, hand targets and switchable grips. Add face shapes for asymmetry, cheek rises, lip corners, a shrinking smile and independent eyelids. Put the eye targets in scene space. Give the irises dark upper shading, amber lower crescents, dark pupils, a white catchlight and tiny controlled sparkles. Eyes lead head turns by two to four frames. Lens reflections should move with the world. Keep the pupils readable through glass.

| Performer | Fixed design | Acting and voice |
|---|---|---|
| Hipi | Lavender hippo, broad pale-lilac front muzzle, nostrils and freckles, two small upper teeth, purple tuft. Turquoise goggles with gold rims and coral band on the forehead. Teal and ivory striped sleeves, yellow stitched bib with brass buttons, red boots. | Round, warm and inquisitive. Shifts weight before reaching. Opens the hands to invite guesses. Gets down to Buddy’s height to listen. Pronounce Hipi like “Hippy”. |
| Buddy | Caramel puppy, cream blaze, short muzzle, dark patch around his right eye, big floppy chestnut ears, little curl and wagging tail. Ribbed green sweater with yellow zigzag. | Earnest little inventor, completely serious about silly things. Leave a beat before the punchline. One ear often knows the answer first. The voice gets smaller with disappointment. |
| Mimi | Small apricot dormouse, peach inner ears, tuft, whiskers, pink nose, large teal round glasses, plum shearling-trimmed coat, warm dark boots and a brush tail. Teal instant camera. | Clear, nimble and precise. Waits for a child to answer. Keeps her composure until the quiet mention of her tail. Say “Mee-mee”. Short quick steps with weight. |
| Buttons | Two snowballs anchored to a lacquered red curled sled. Three black buttons, curved closed eyes, six little smile coals, one orange carrot, two twig arms, red ribbed pompom hat, long yellow knitted scarf with fringe. | The wonderful joke is total composure. Fixed smile. Only gravity, handling, air and inertia move him. No blink, steering or independent gesture. |

**Material recipe.** Start from the sampled appearance of the art in a colour-managed viewer. Build soft directional gradients on rounded forms with a smooth transition into cool violet shadows. Use painted colour variation anchored to UVs or object space. Add dark aubergine silhouette strokes with fine internal accents. Vary line weight by distance and object priority. Test approximately 3–5 px on the foreground silhouettes at 1080p. Mask outline seams inside eyelids and mouths. Give gold and goggles controlled broad glints, snow a fine diffuse sparkle, coat trim soft scalloped fibres, boot toes a reflected horizon, wool a knit normal and stitched hems. Use mipmaps. Watch the sweater stripes on the move.

**Set and light.** Build one continuous hillside. A clubhouse porch and flat camera station overlook a shallow smooth path descending screen right into a soft drift. Run the photo sightline across the slope. The daisy mat starts near the path by the porch. Farther uphill are snowy firs, layered blue ridges and a few cabins with honey windows. Near branches, middle tracks and far mountains move at different rates. A low sun behind screen right gives a thin warm edge. Large soft blue sky fill, clean white snow bounce under chins, lavender contact shadows. Exposure stays locked. Preserve cream highlights and dark pupils. Use soft depth separation for the close-up, clear layer separation in the chase. Avoid fog over faces.

**Movement.** Block poses before splining. Use different rhythms for a heavy boot push, a puppy bound and a dormouse dash. Compress for 3–5 frames before the launch, follow a believable arc, plant toes and let the hips pass over the foot. Offset ears, straps, fringe and pompom by their weight. Animate from contacts out. Hands close around the camera body and depress its button. Track snow prints at planted paws, lip ridges along runners and powder only at impact. Let the sled gain speed gently downhill. Angle the scarf with velocity and let it fall after the halt. Use a short secondary settle in the hat. Keep cuts on a consistent side of the hill. Start with a 32–38 mm equivalent for tracking, 45–55 mm for groups and 65–80 mm for the intimate reverse. Choose a new composition when the dramatic question changes. A two-line exchange needs a reaction, action or fresh angle.

### Continuity and the little why

- The instant camera has two distinct indicators. White dots count unused prints. Amber lights are the timer. Only three shutter releases, at 00:03, 01:09 and 05:07. Capture frames 90, 2070 and 9210 through the lens. Show a fringe in photo one, Buddy’s tail in photo two and all four faces in photo three. The first timer is already running at the opening. Its last light comes on at 00:02. During the pursuit Mimi carries the camera with the first print safely clipped in its tray. The last two use identical seven-second timers. The practice count is Buddy tapping his knees. The final portrait includes the raised scarf and airborne ears.
- On the packed strip the sled starts from rest when released. The hill supplies the downhill pull. The daisy mat is thin, wide, firmly backed and laid flush so the underside rubs across it. Show visible travel over the weave as the cap and then sled slow. Keep the mat still and use no bump or instant freeze. A little resistance exists even on the smooth run. On this gentle slope the mat can keep the stopped sled in place. Preserve that position through the last picture.
- Same red cap, underside down, same starting height, slope and release without a shove. First a bare lane, then a lane with the mat, then move the mat to the original lane. Keep the camera scale fixed for comparison. In the side view choose an angle that shows both lanes. Let children see and hear the different stopping distances before naming friction. Avoid any claim that every rough surface always has greater friction. The first drift stop is a different visual gag.
- The snowman stays a snowman. A fixed grin makes the audience think he has a plan. The emotional turn belongs to Buddy. His first solution hides his own face, so when Mimi offers her tail he recognises what she means. Give the echo of “a very good tail” exactly the same rhythm both times.

## Complete screenplay • Runaway Snowman!

**Hipi and the Little Whys · S06E01 · Tiny Wiggle TV · English · 06:00**

The morning after the first snow, Buddy wants a picture beside the snowman he made. Three sheets of instant film. Four friends to fit in. One snowman who keeps leaving.

Read each numbered block as a timed piece of action. Use the motivated inserts and reverses inside the block. The small time beside each line is the planned start, measured from the first frame. Directions in italics are silent. All the spoken words are here. Hold the pauses, especially Buddy looking at the picture and Mimi waiting for the child’s guess. No narrator. Buttons never speaks.

### 1 • Nobody move

**S01 · 00:00–00:04**  
Lens view. Three friends and a snowman squeezed together. Last amber light. Buddy lifts his paw off a red runner. Only the snowman glides out right. Shutter at 00:03 catches three friends looking after him and the last yellow fringe. Dry click, then a squeak.

- 00:00.2 **Mimi** *(whispered command)* — Nobody move!
- 00:02 **Buddy** *(to the escaping hat)* — Buttons?

**S02 · 00:04–00:06**  
Snap to the side. The print feeds into a tray. Mimi pops the camera off its low stand as the other two spring right. Two white film dots remain.

- 00:04.2 **Hipi** *(delighted alarm)* — Runaway snowman!

**S03 · 00:06–00:12**  
Low three-quarter tracking wide. Mimi left, Buddy bounding, Hipi reaching, Buttons grinning on his red sled. At 00:09 hit the cover composition in stride. A mitten misses by one tassel. Boots kick snow into the lens.

- 00:06.4 **Buddy** *(calling after a friend)* — Wait! You forgot your picture!
- 00:10 **Hipi** *(short effort)* — Almost!

**S04 · 00:12–00:18**  
Runner height. Sled noses into a soft drift, sinks and stops. Hipi brakes, Buddy sinks behind him. One brown ear pokes up. A hollow poof, then two plucked notes as the pompom wobbles.

- 00:14.4 **Buddy** *(muffled in powder)* — Got him.

**S05 · 00:18–00:24**  
Over Mimi’s glasses back at the stand. Tilt the developing print until the scarf tip resolves. Buddy compares it with the real fringe. A match cut makes the two tips touch.

- 00:18.4 **Mimi** *(appraising)* — Three lovely faces.
- 00:21 **Buddy** *(formally)* — And the end of a scarf.

**S06 · 00:24–00:30**  
Wide by the clubhouse porch. Hipi opens a brand-new blue book next to the fat red one. A little paper star falls out of the old book onto the bare first page. Buddy sets the print there, then lifts it again.

- 00:24.2 **Hipi** *(proud)* — Our second Big Book of Whys!
- 00:27.4 **Mimi** *(eager)* — First page. First snow.

**S07 · 00:30–00:36**  
Over Buddy’s shoulder. In the snow beside the book he draws three small heads, then a fourth with a carrot. He nestles his paw print next to the fourth. His tail thumps steadily.

- 00:30.3 **Buddy** *(matter of fact)* — I made Buttons out of last night’s stars.
- 00:34 **Buddy** *(softly)* — Right here. By me.

**S08 · 00:36–00:42**  
Macro on the camera. Two white dots on the side. Mimi puts the camera down and flips a round red lens cap onto the smooth path. It skims onto a flat green mat with a yellow daisy and slows to rest. A very distinct shhh–frrp.

- 00:36.2 **Mimi** *(counting the dots)* — Two pictures left.
- 00:39.1 **Hipi** *(making a promise)* — All four of us. I promise.

### 2 • A very good tail

**S09 · 00:42–00:48**  
Profile wide. The three tow Buttons uphill to the posing spot. Hipi holds the sled. A breeze lifts the scarf. Buddy narrows one eye and sights along the wool like a sea captain.

- 00:42.3 **Buddy** *(sudden certainty)* — Aha! I know why he got away.

**S10 · 00:48–00:54**  
From behind the yellow fringe. Buddy spreads it like a sail, leans into the wind and gets a face full of knitting. Springy bass slides up and cuts out.

- 00:48.2 **Buddy** *(grandly)* — He’s a boat! That’s his sail!
- 00:52 **Mimi** *(suppressing a giggle)* — A snowboat?

**S11 · 00:54–01:00**  
Tight on Buddy winding the scarf snug. He tucks the end in with one careful claw. Hipi still holds the runner. The wind drops. Every pine tip goes still.

- 00:54.4 **Buddy** *(confidential)* — There. No more sailing, Captain Buttons.

**S12 · 01:00–01:06**  
Mimi docks the camera. Side insert of two film dots. Ring the three amber timer lights at 01:02, 01:05 and 01:08. Cut with the first ping to her scampering into place.

- 01:00.2 **Mimi** *(buoyant)* — Ready for picture two?
- 01:03 **Buddy** *(saluting)* — Aye aye!

**S13 · 01:06–01:12**  
Lens view. Hipi lets go. Sled creeps right, scarf still tucked. Buddy dives behind Buttons to grab a runner. His head disappears. Click at 01:09. A tail sticks up over the red hat.

- 01:06.2 **Hipi** *(under the breath)* — He’s doing it again.
- 01:08.1 **Buddy** *(effort)* — Oop!

**S14 · 01:12–01:18**  
Tight on the second print sliding out. Three faces, counting the snowman. The tail seems to grow straight out of his red hat. Match to Buddy’s actual tail wagging behind the print.

- 01:12.3 **Mimi** *(puzzled)* — Since when do snowmen have tails?
- 01:15.8 **Buddy** *(initially proud)* — Oh! That’s mine!

**S15 · 01:18–01:24**  
Top down. Set both prints beside the four heads drawn in snow. Buddy matches each face with a paw. His paw stops at the empty place beside Buttons. One film dot remains.

- 01:18.3 **Hipi** *(quiet realisation)* — We got Buttons.
- 01:21 **Buddy** *(trying to sound cheerful)* — You got a bit of me.

**S16 · 01:24–01:30**  
Low through the runners. Buddy tests holding on from behind. His ears flatten against the sled. Hipi looks at the one remaining dot, then kneels. Strings thin to just room tone and soft wind.

- 01:24.3 **Mimi** *(careful)* — One picture left.
- 01:27 **Buddy** *(offering a solution)* — I can hold him again.

**S17 · 01:30–01:36**  
Close on Buddy. With one paw he takes the second print. Mimi braces the sled in his place. The other paw traces the little patch of space where his face should be.

- 01:30.4 **Buddy** *(brave little joke)* — It’s a very good tail.

**S18 · 01:36–01:42**  
Eye-level two-shot. Hipi sits close and lays a hand on the green shoulder. At 01:39 match the quiet reference. Buddy looks down, breath catches. Leave room after the last word.

- 01:36.6 **Buddy** *(barely above a whisper)* — I wanted one with my face in it.

**S19 · 01:42–01:48**  
Hold the eyeline, then reverse to Hipi at Buddy’s height. Hipi turns the print so both can see. Hipi covers the tail with one thumb, then points gently to Buddy’s nose.

- 01:43 **Hipi** *(gentle)* — That’s my favourite bit of you.

**S20 · 01:48–01:54**  
Mimi’s view. Buddy peeks over the print. Hipi moves shoulder to shoulder with him. Together they look down at Mimi’s paws holding the runner. Buddy pockets the print. One soft plucked note returns.

- 01:48.3 **Hipi** *(quietly determined)* — We need something else to hold him.
- 01:52 **Buddy** *(looking around)* — Something with paws?

### 3 • The little red clue

**S21 · 01:54–02:00**  
At paw height Buddy notices the lens cap on the daisy. He flicks it back up the smooth path. It reverses downhill, hisses over the snow and slows on the mat. His ear uncurls on the frrp.

- 01:54.2 **Mimi** *(pointing with her chin)* — There’s my lens cap!
- 01:58.2 **Buddy** *(to the cap)* — You stayed.

**S22 · 02:00–02:06**  
Use the cap’s curved rim to frame a reflection of the red runner. Focus to Hipi’s eyes, then the mat. Hipi picks up the cap. Three bright notes up.

- 02:00.3 **Hipi** *(recognition)* — I see a why!
- 02:02.5 **Hipi** *(curious)* — Why does it slide here, but stop there?

**S23 · 02:06–02:12**  
Overhead wide. They park the sled in the soft drift. Mimi smooths two parallel short lanes down the same gentle slope. Buddy lays a twig across both as a starting mark. The daisy mat lies flush halfway down one lane.

- 02:06.5 **Mimi** *(inviting play)* — Let’s give that cap another ride.

**S24 · 02:12–02:18**  
Side insert, almost level with the snow. Hipi holds the cap flat at the twig on the bare lane. Buddy’s nose inches forwards. Nose, cap and twig line up.

- 02:12.3 **Buddy** *(being an umpire)* — No pushing.
- 02:15 **Hipi** *(solemn)* — Just letting go.

**S25 · 02:18–02:24**  
Locked profile. Fingers open vertically. Follow the red cap travelling well past the daisy in the adjacent lane. A long glassy shhhhh. It coasts onto the flat and slows. Buddy plants a blue berry twig there.

- 02:19 **Buddy** *(stretch the vowel)* — Wheeeee!
- 02:22.1 **Mimi** *(surprised)* — All the way over there!

**S26 · 02:24–02:30**  
Overhead. Retrieve the same cap. Same start, other lane, daisy ahead. Mimi addresses the viewer. Leave three clear seconds for a guess, with Buddy’s pupils darting between the mat and the far twig.

- 02:24.1 **Mimi** *(to the child)* — Where will it stop this time?

**S27 · 02:30–02:36**  
Exact same profile and scale. Release. Matching initial glide. The cap crosses the green edge cleanly, slows through the fibres and settles on a yellow petal. Shhh–frrp. Buddy, expecting more, keeps following nothing.

- 02:30.6 **Buddy** *(a note cut short)* — Whee…
- 02:34.3 **Buddy** *(doubling back)* — Oh!

**S28 · 02:36–02:42**  
Macro tracking backwards from the stopped cap to Buddy’s paw. He slides a pad along the snow and across the mat. The weave bends under it. A tiny squeak. He rubs the same patch twice.

- 02:36.3 **Buddy** *(interested)* — My paw slides here.
- 02:39.2 **Buddy** *(pressing down)* — Here it gets all tuggy.

**S29 · 02:42–02:48**  
High wide. Swap the mat to the other lane. Leave the blue twig exactly where it was. Hipi returns the cap to the very first start. Mimi flattens the mat edge with a boot.

- 02:42.3 **Hipi** *(testing an idea)* — What if we move the mat?
- 02:45.4 **Mimi** *(teasing)* — Think we can fool it?

**S30 · 02:48–02:54**  
Return to the original profile. Lift fingers. Cap slows on the daisy in its new lane. Buddy had stationed himself at the distant twig. His jaw drops. Let the short frrp finish alone.

- 02:51.3 **Buddy** *(calling from far away)* — It stopped at the flower again!

**S31 · 02:54–03:00**  
Extreme close-up down at mat level. A transparent side cutaway shows the curved underside sliding across compressing loops. A few snow grains roll on. Come back to the real cap with a soft wool sound.

- 02:54.3 **Mimi** *(discovering)* — The mat rubs against the cap.
- 02:57.4 **Hipi** *(soft emphasis)* — That slows it down.

**S32 · 03:00–03:06**  
Two-shot across the lane. Buddy slides a paw slowly against Hipi’s palm. Hipi feels the tug. They change direction, then both look back at the stopped cap.

- 03:00.2 **Hipi** *(one new word)* — That tug is called friction.
- 03:03.2 **Buddy** *(savouring the sound)* — Friction. Frrr…

**S33 · 03:06–03:12**  
Over Hipi’s shoulder. Tilt from yellow petal under the red cap to red sled in the drift. Buddy holds up the cap so it appears to be wearing the snowman’s hat.

- 03:06.2 **Mimi** *(following the match)* — This mat grips the cap better than the snow.
- 03:10.3 **Buddy** *(a plan)* — What about a sled?

### 4 • A place for Buddy

**S34 · 03:12–03:18**  
Wide from the porch. Unwind the scarf. Lift Buttons and his sled out of the drift together. Buddy hugs the green mat, then rolls it out just downhill of the posing spot. Two flicks of the corners sync to snare brushes.

- 03:12.2 **Hipi** *(energised)* — Let’s try it with Buttons.
- 03:15.3 **Mimi** *(guarding the camera)* — Practice first. Save our last picture.

**S35 · 03:18–03:24**  
Insert. Put the lens cap back on for rehearsal. Buddy pats the daisy. Hipi steadies the sled at a twig only a short glide uphill. Mimi smooths the mat flat against the packed surface.

- 03:18.4 **Buddy** *(to the flower)* — Can you hold my snowman for me?

**S36 · 03:24–03:30**  
From inside the red curl, frame three hopeful faces. Hipi opens both hands. The sled slides across the seam without a bump. Frrrp. Scarf swings forward. The pompom does one extra bob.

- 03:24.2 **Hipi** *(breath held)* — Letting go…
- 03:28.5 **Mimi** *(in wonder)* — Look at that.

**S37 · 03:30–03:36**  
Medium. Buddy checks behind Buttons, under the curl, behind himself. Both of Hipi’s hands are up. Both of Mimi’s are up. Buddy looks suspiciously at his own paws and lifts those too.

- 03:30.1 **Buddy** *(counting)* — Nobody’s holding him.
- 03:33.4 **Buddy** *(astonished)* — I’m not holding him!

**S38 · 03:36–03:42**  
Lens axis, cut to their side so the viewer sees the problem. Buddy slips into the old space by Hipi. Buttons has stopped just beyond the right edge of the picture. Mimi uncaps the camera and peers through the finder.

- 03:36.4 **Mimi** *(one eye shut)* — I’ve got Buddy. I’ve got Hipi…
- 03:40.1 **Mimi** *(dry)* — Half a carrot.

**S39 · 03:42–03:48**  
Finder insert. Pan right until Buttons fits. Buddy disappears left. Pan left. Carrot again. On the third pan Buddy leans in from the wrong side. A bassoon answers the pan in the opposite direction.

- 03:42.3 **Buddy** *(popping in)* — Hello!
- 03:45.3 **Buddy** *(popping out)* — Goodbye!

**S40 · 03:48–03:54**  
High wide. Hipi starts to move the heavy snowman, stops, sees the little tripod and raises one eyebrow. Buddy has already lifted the tripod with one paw. Hold their shared look.

- 03:48.3 **Hipi** *(thinking aloud)* — We could move the whole snowman…
- 03:51.5 **Buddy** *(bright)* — Or this little thing!

**S41 · 03:54–04:00**  
Boot-level lateral dolly. They back the stand away on the flat porch, step by step. In the finder, four chalk-like corners now surround the entire daisy and three sets of footprints. No letters or UI outside the finder.

- 03:54.2 **Mimi** *(directing precisely)* — Back a bit. A bit more.
- 03:58.3 **Mimi** *(pleased)* — There!

**S42 · 04:00–04:06**  
Overhead through the camera strap. Buddy draws a little heart in the snow for his new place beside Buttons. The original three heads plus carrot sketch is visible near the porch beyond it.

- 04:00.2 **Buddy** *(privately to Buttons)* — That’s my spot. Don’t let anyone sit there.

**S43 · 04:06–04:12**  
Tight. A loose clump of snow slips from the hat onto the heart. Buddy gives it a long look. Two twig fingers are already pointing straight at it. No movement from Buttons himself.

- 04:08.3 **Buddy** *(polite but firm)* — Excuse me. I was saving that.

**S44 · 04:12–04:18**  
Profile. Buddy scoops the clump onto his head like a tiny second hat. Mimi and Hipi snort. A little bounce rolls it off. Mimi checks the final film dot. The score curls into the three timer pitches.

- 04:12.5 **Hipi** *(laughing)* — Now there are two of you!
- 04:16 **Mimi** *(soft challenge)* — Last picture. Ready?

### 5 • The last click

**S45 · 04:18–04:24**  
Mimi’s point of view. A glint of red. Push in. Buttons is still parked on the daisy. His scarf lies across Buddy’s marked spot. Buddy nearly sits on it, notices, and drapes it over his own shoulder.

- 04:19 **Buddy** *(settling in)* — You can share.

**S46 · 04:24–04:30**  
At the tripod. Mimi puts the cap in her pocket. Hipi pats the snow beside Buddy. Mimi’s smile fades as she sees the gap from the camera to the group. Her boots shuffle.

- 04:24.3 **Mimi** *(trying to sound casual)* — It’s quite a long way back.
- 04:27.6 **Hipi** *(checking the distance)* — Those are a lot of steps.

**S47 · 04:30–04:36**  
Reverse from the mat. Mimi rehearses a tiny dash towards them as Buddy taps three beats on his knees. On the third beat she’s only halfway. No camera ping, no shutter. She skids to a standstill.

- 04:30.3 **Buddy** *(steady rehearsal count)* — One… two… three.
- 04:34.1 **Mimi** *(catching her breath)* — I’m not in it.

**S48 · 04:36–04:42**  
Two-shot from Mimi’s height. Buddy looks at the empty space beside him and then at the failed print sticking out of his pocket. His ear lifts before his head does.

- 04:36.3 **Mimi** *(same brave voice Buddy used)* — You might get my tail.
- 04:39.7 **Buddy** *(quiet recognition)* — That’s a very good tail.

**S49 · 04:42–04:48**  
Buddy steps into her view. He folds the print safely away and offers her the heart he has traced with a paw in the air. Hipi comes in behind and kneels. Brief reprise of the quiet melody.

- 04:42.3 **Buddy** *(warm, decisive)* — But I want your face in it.
- 04:46.4 **Hipi** *(softly)* — All four.

**S50 · 04:48–04:54**  
Wide across the gap. Buddy measures his long bound against Mimi’s little tracks. Hipi takes the yellow scarf end off Buddy’s shoulder and lets it hang loose. Buddy gives Mimi his place on the heart beside Buttons and backs up to the camera.

- 04:48.2 **Buddy** *(conspiratorial)* — You sit here. I’ll do the running.
- 04:52.1 **Mimi** *(relieved)* — Are you fast?

**S51 · 04:54–05:00**  
Very low. Buddy settles into a runner’s crouch at the stand. His ear rises like a flag. A cut to his view finds Hipi making space on the other side of Mimi. Hold a breath. No tick yet.

- 04:54.2 **Buddy** *(dead serious)* — Once, I caught my own tail.

**S52 · 05:00–05:06**  
Insert his paw on the timer. First light at 05:00. Pull wide as he launches. Second at 05:03. He plants, bounds and turns, ears trailing. Third at 05:06 on the cut. Leave the middle of this run free of score.

- 05:00.4 **Hipi** *(cheering)* — Go, Buddy!
- 05:03.5 **Mimi** *(patting snow)* — Right here!

**S53 · 05:06–05:12**  
Camera view. Buddy lands at 05:06, with Mimi on the heart and Hipi leaning in. The gust of his landing flips the scarf over Buddy’s eyes. Mimi lifts it a split second before the click at 05:07. His ears are still in flight. Cut on the click to their held smiles.

- 05:06.1 **Buddy** *(out of breath)* — Cheese!

**S54 · 05:12–05:18**  
From behind the camera we see all three film dots dark. Buddy runs up as the print emerges. He catches it face down. The others peer around both shoulders. Let them hear the rollers wind down.

- 05:12.5 **Buddy** *(eyes shut)* — Tell me when I’m in it.
- 05:16 **Mimi** *(looking closer)* — I see an ear.

**S55 · 05:18–05:24**  
Macro. Image develops from a faint wash. One ear, two, a nose. Pull back on the first full chord. Four unmistakable faces, Mimi lifting the scarf, Buddy looking straight into the lens. Hold the whole print for three seconds.

- 05:18.1 **Mimi** *(growing delight)* — Two ears…
- 05:20.6 **Hipi** *(smiling)* — There you are.

**S56 · 05:24–05:30**  
Close on Buddy. He checks each friend against the photograph one by one. He brushes Mimi’s cheek, then taps the tiny version of it. A relieved laugh turns into a group squeeze.

- 05:24.2 **Buddy** *(a little surprised)* — There I am.
- 05:27.3 **Buddy** *(to Mimi)* — There you are, too.

**S57 · 05:30–05:36**  
Top down on the new book. Hipi fits the good photo to the first page under four paper corners. Buddy passes Mimi his tail print. She stacks it with the scarf print. Buddy gently stops her paw.

- 05:30.4 **Hipi** *(reading the picture)* — Our first snow. All four of us.
- 05:34.2 **Buddy** *(quickly)* — Keep those!

**S58 · 05:36–05:42**  
Wider over the book. Buddy slips the first two prints into smaller corners on the facing page. His paw traces the path from the yellow scarf, to the tail, to the four friends. The paper star goes between them.

- 05:36.2 **Mimi** *(curious)* — Even the one with just your tail?
- 05:39.4 **Buddy** *(fond)* — That’s how we got to this one.

**S59 · 05:42–05:48**  
Low across the book to the mat. Hipi sketches the little daisy and the sled in the margin. Mimi hands Buddy the red cap from her pocket. He puts it on the yellow flower. Someone’s tail begins to wag behind it. Three answering pizzicatos.

- 05:42.3 **Hipi** *(wondering)* — What else could we slide on that mat?
- 05:46.1 **Buddy** *(to his tail)* — Nobody move.

**S60 · 05:48–05:54**  
Side insert. The wagging tail sweeps the cap off the mat. It glides a short way down the snow. Buddy bounds after it, turns a tight circle and sits, very gently, on the end of his own tail. Tiny triumphant flute.

- 05:49.1 **Mimi** *(laughing)* — Did you catch it?
- 05:52.1 **Buddy** *(proud)* — My tail? Twice now!

**S61 · 05:54–06:00**  
Hipi looks straight at us over the book. Behind, Mimi puts the recovered cap on the camera. Buddy leans into frame with his best photo grin. Iris around all four faces on the page, then a final soft frrp and a clean decay.

- 05:54.2 **Hipi** *(an invitation)* — Your turn! What slides at your house? What makes it stop?

## Recording, score and sound edit

Use the original synthetic character samples in `references/voices/` for continuity. In the full project inspect `season/season5/voices.py`, `references.py`, `words.py` and `score.js` inside the Hipi series. Read the actual paths before adapting them. Point every write to this new episode. The repository’s `cache/chatterbox-env/bin/python` and the series’ `season/season3/work/env/bin/python` are possible existing environments. Check that the required cached models load locally. Use the available offline synthetic voice pipeline, with Chatterbox for takes and the project’s alignment workflow if available. If unavailable, use a local offline TTS engine with three distinguishable synthetic voices, disclose any change and compare the proof to the samples. Never imitate a real person. No paid API.

Record the quiet and chase lines first. Use one take per remaining line initially, recording alternatives only where delivery, pronunciation or timing fails. Save clean dialogue by cue ID. Direct the mood in the text. Keep the breath and pause around the tail joke. Record the shared giggle, effort, breath and snort separately. Check the chosen words against the script by ear and offline transcription where available. Retime gestures around real syllables. If a line crowds the next cue, try a cleaner take or move the onset slightly within its block. Protect shutter hits, the prediction pause and the six-minute ending.

Drive jaw, lip closure, tongue and cheek shapes from aligned sounds. Include rest, sealed M/B/P, F/V, round O/U, broad E, open A and narrow consonants. Start a closing movement a frame or two early. Retain Hipi’s peg teeth without slicing through the lower lip. No mouths on held pauses unless breathing. Keep listeners alive through gaze and posture. Deliver separate English captions timed to the selected audio. Keep important speech action above the bottom 150 px at 1080p. Only the photographed book and the story props may carry diegetic marks. The cover typography is for the thumbnail alone.

### Original cue sheet

Write and synthesize an original score with individual parts. Use a three-note question, D–F♯–A, and a soft descending answer, A–E–D. Let the timer borrow the rising notes. Give the cap a short brushed “frrp” that children can recognise with their eyes closed. Stay out of the centre of the vocal range. Avoid a bed of music beneath every line.

| Time | Sound and music direction |
|---|---|
| 00:00–00:18 | Open on breath, timer, click. At 00:04 spring into pizzicato strings, plucked bass and woodblock at 120 BPM. Separate squeak, runner hiss and powder thump. Cut the bass when the ear appears. |
| 00:18–00:42 | A little felt piano waltz. Room for the printer rollers. Plant the cap sound at 00:36 without calling attention to it. |
| 00:42–01:18 | A mock sea shanty in 6/8, bassoon and muted plucks. Stop on the tucked scarf. Let the pings come through. One absurdly proud note for the tail. |
| 01:18–01:54 | Thin to one string, then wind, breath, cloth and paper only from 01:30 through Hipi’s answer. The first returning pluck lands under the shared look. |
| 01:54–02:24 | The frrp becomes a rhythmic figure. A marimba plays the question at 96 BPM. The bare run has a long airy glide. |
| 02:24–03:12 | Leave silence for the prediction. Give the short glide the same onset and a shorter tail. Brushed fibres and light taps in stereo. Answer the question on the flower. |
| 03:12–03:48 | Plucked cello doubles the mat being unrolled. The heavier sled has a lower frrp. Wind instrument answers the camera pans. |
| 03:48–04:24 | Light footsteps in 2/4, then a single bright tap for the snow hat. Let the laugh breathe. |
| 04:24–05:00 | Three knee taps. Bring the quiet tune back on Mimi’s offer. Buddy takes up the melody an octave higher as he changes places. Leave the crouch quiet. |
| 05:00–05:18 | Timer at 05:00, 05:03, 05:06. Footfalls between. Soft scarf flick then two-part mechanical click at 05:07. Rollers and a small held breath while the picture develops. |
| 05:18–06:00 | Open the harmony as all four faces appear. Reprise the waltz as the prints meet. One cheeky flute turn for the tail. Lower the music for the audience question. Resolve with the frrp, leaving room for its decay. |

Mix separate dialogue, score, effects and ambience stems at 48 kHz. Duck music from actual speech with smooth attack and release. Keep transients gentle. Verify in mono, headphones and small speakers when available. Two-pass loudness target −16 LUFS integrated within 1 LU, true peak at or below −1.5 dBTP on the encoded file. Aim for crisp consonants without harsh sibilance. Keep the acoustic perspective continuous across edits.

## Deliver and verify

- Keep an editable project with rig sources, procedural materials, cue data, animation curves, synthetic score, original effects, caption source and a documented local build command. Support rendering by frame, range, contact sheet, full episode and resume. Record exact versions, hardware renderer, proof speeds and actual output sizes. Write your build instructions in a new `BUILD.md`.
- Save both proof clips, the matched frame pairs and a contact sheet with at least one frame from each timed block. Check the whole 540p animatic with sound before the final render. Watch all the full-resolution cuts around the timer, mat and scarf. Verify no floating contacts, sliding feet, missing props, dead eyes, tail collisions, repeated holds, shimmer, black joins or exposure jumps. Fix just the affected ranges.
- Deliver `output/ep001-runaway-snowman.mp4` in 1920×1080, square pixels, 16:9, constant 30 fps progressive, H.264 with BT.709 colour conversion and tags, yuv420p, high-quality encode and fast start. Try libx264 CRF 16 preset fast for final chunks. Check the compressed snow and contour detail before locking settings. Stereo AAC 48 kHz at 256 kb/s. Also provide `output/captions.en.srt`, `output/mix.wav` and `output/qa.md`. Retain both supplied thumbnails.
- Decode the finished MP4. Confirm exactly 10,800 frames and 360 seconds, A/V agreement within one frame after accounting for encoder delay, no clipped first or last sounds, all 105 lines present in order, corrected captions and measured final loudness. Confirm the three photographs align with the actual shutter poses. Compare the finished cut at 00:09 and 01:39 against the same art and check several frames between poses. Deliver an honest report of what was rendered, what you inspected, visible differences and any unfinished work.

Begin by opening the references and building the first proof. The finished film should make a child remember that Buddy wanted Mimi’s face in the picture, and remember the sound the red cap made when it stopped.
