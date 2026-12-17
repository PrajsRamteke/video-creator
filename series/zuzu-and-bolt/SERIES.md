# Zuzu and Bolt: series guide

A funny space cartoon for kids 3 to 7. Four friends fly the **Wiggle Rocket** from planet to planet and solve one silly space mystery per episode. Same engine and script format as the main show (see `.claude/skills/create-episode/SKILL.md`), different cast and places.

Build from the project root: `node engine/build.js N --series=zuzu-and-bolt` (add `--sheet=10,60,120,180,240,300` for stills only). Episodes live in `series/zuzu-and-bolt/episodes/epNNN/episode.txt`.

## Cast (use these ids in the script)

| id | Who | Personality and running gags |
|---|---|---|
| `zuzu` | Zuzu, a small purple alien, the star | Curious, fearless, presses every button. Says "Zip, zap, zoom!" when excited and "What does this one do?" before trouble. |
| `bolt` | Bolt, an orange robot | Careful and literal. Starts lines with "Beep." and "calculates" silly numbers ("I calculate a ninety nine percent chance of sticky"). Scared of rust and water. Loyal. |
| `whiskers` | Captain Whiskers, a cat in a space helmet | Captain of the rocket. Sleepy, loves naps and fish snacks, pretends to be brave ("A captain is never scared. I am only checking under my seat."). |
| `mimi` | Mimi, a tiny floating star | Flies (default height y 520). Says very little: "Twinkle!" plus one or two words. Glows and giggles. Often spots the clue first. |
| `narrator` | Narrator | Asks the viewer questions ("What do you think is inside?"). |
| `noodle` | Noodle the Snake, guest from the other show | Only for a crossover. His body trails 400 px behind his head. |

Sizes on stage: Zuzu, Bolt and Whiskers are each about 200 px wide and 250 px tall. Keep 280 px or more between characters.

## Places (all use `day`)

`ship` (inside the rocket: big round window, control desk; the home base), `moon` (grey craters, Earth in the sky), `candyland` (pink, giant lollipops), `iceplanet` (ice spikes, green lights in the sky), `glowforest` (dark purple, giant glowing mushrooms), `desert` (orange sand, cactus, two suns), `robotcity` (night city of lit towers). For a visit to Earth: `meadow`, `pond`, `forest`.

## Useful tricks

- **Rocket flying past** at the start of a planet scene: `> r prop:img:rocket -200,320 2.5` then `> sfx whoosh` and `> r to 2200,240 1.4 steady`.
- **Floating** (no gravity): `> zuzu to 600,420 1.2` and `> zuzu tilt 160 1`; come back with `> zuzu to 600,880` and `> zuzu tilt 0`.
- **A voice from off screen or the dark:** `> whiskers at 1500` then `> whiskers hide`; later `> whiskers show`.
- **Pictures as props:** `> x prop:img:<name> 900 2`. Run `ls assets/img` for the full list. Space ones: rocket, ufo, planet, comet, earth, robot, satellite, telescope, moon, star, sun. Handy ones: key, popcorn, magnet, bell, clock, trophy, flag, crown, candy, donut, cookie, cheese, milk, sock, teddy, map, flashlight, mirror, drum, note, lightbulb, bubbles, mouse, fish, whale, gift, balloon, cake, pizza, snowman, snowflake.
- The camera moves in on whoever speaks, so someone standing far to the side can be cut off for a moment. That is fine in motion. Use `> cam wide` only when something high or wide must be seen (a prop in the sky, a very big prop), then `> cam auto`.
- Picture props (`img:`) are placed by their bottom edge and are square; a very large one (scale 5 or more) needs a y around 880 to 950 and space above it.
- Pictures and props cannot talk. Let a cast member or the narrator speak for them.
- Props accept the same gestures as characters (`hop`, `shake`, `spin`, `hide`, `show`).
- A big round button: `> btn prop:img:circle 960,690 1.2` (sits on the control desk in `ship`).

## Every episode must

- Start with **action in the first 5 seconds** and no greeting. Plant **one curious question** in the first 20 seconds and answer it only near the end.
- Use **7 or 8 short scenes** (each under 70 seconds) in **at least 5 different places**. Start and end in a different place where the story allows.
- Have the narrator ask the viewer something at 2 or 3 scene ends.
- Use lots of small actions between lines (hop, jump, shake, emote, sfx, fx, props moving).
- End with one kind lesson said in one sentence, then a last small joke.
- Run 6 to 7 minutes: **700 to 800 spoken words**.
- Header: `title`, `description`, `moral`, `tags`, `thumb` (part of a spoken line at the most exciting, most colourful moment; it becomes the thumbnail), `pace: fast`, `speed: 1.15`, `outro` (one line teasing tomorrow). Titles start with "Zuzu and Bolt:" only if natural; short is better.
- Write for the voice engine: plain words, short lines under 110 characters, numbers as words, no invented spellings.

## The ten episodes of season 1

1. **The Big Red Button** – a button says "do not press". Zuzu presses it. What does it do?
2. **Who Ate the Moon?** – the moon has a bite missing. Who did it?
3. **Bolt Has the Hiccups** – every "hic" makes something silly pop out. How do you cure a robot?
4. **The Planet That Giggles** – the ground laughs when you step on it. Who is laughing?
5. **The Lost Little Star** – a baby star falls into the rocket. Where does it belong?
6. **Captain Whiskers Goes Fishing** – something huge pulls the fishing line. What is on the hook?
7. **The Upside-Down Day** – Zuzu turns gravity off and lunch floats away. How do they get down?
8. **The Great Robot Race** – Bolt is the slowest racer in Robot City. Can he win?
9. **The Noisy Night** – a strange "boom, boom" keeps everyone awake. What is making it?
10. **The Present from Planet Earth** – a gift floats up with a tag that says "From N". Who is N?
