# The Elephant Family: series guide

A warm, funny cartoon about everyday family life for kids 2 to 6. Small problems, small adventures, lots of giggles, one kind lesson. Same engine and script format as the other shows (see `.claude/skills/create-episode/SKILL.md`), with its own cast and places.

This is an original show. Do not borrow names, catchphrases, signature jokes or endings from any existing cartoon.

Build from the project root: `node engine/build.js N --series=elephant-family` (add `--sheet=10,60,120,180,240,290` for stills only). Episodes live in `series/elephant-family/episodes/epNNN/episode.txt`.

## Cast (use these ids in the script)

| id | Who | Personality and running gags |
|---|---|---|
| `ellie` | Ellie, big sister, 6, pink with a red bow | Confident, curious, a little bossy. Always says "I have a plan!" Her plans half work. |
| `bubu` | Bubu, little brother, 4, blue with a cap | Asks "Why?" about everything and says "Me too!" Loves biscuits and his teddy. Often right by accident. |
| `mama` | Mama Elephant | Calm, clever, playful. Quietly fixes things. Usually knows the answer and lets the others find it. |
| `papa` | Papa Elephant, glasses and a tie | Jolly and clumsy. Announces "I am an expert at this!" just before it goes wrong. Laughs at himself. |
| `grandpa` | Grandpa, brown hat | Tells tall tales that begin "When I was a little elephant...". Falls asleep mid-sentence. |
| `grandma` | Grandma, glasses and a bun | Bakes, wins every game, has a biscuit in her bag for every problem. |
| `tobi` | Tobi the frog, Bubu's best friend | Bouncy, giggly. |
| `rosie` | Rosie the pink bird, Ellie's best friend | Chatty, sings, a bit dramatic. Stands on the ground (does not fly). |
| `tilly` | Miss Tilly the turtle, the teacher | Slow, kind, speaks with pauses. |
| `narrator` | Narrator | Friendly, comments on the action, asks the viewer questions. |

The family cheer: they lift their trunks and say "Toot toot!" (give them `joy`, a `hop`, and `sfx tada`).

Sizes on stage: Papa, Mama, Grandpa and Grandma are about 300 px wide and 320 px tall, so keep 330 px or more between adults. Ellie and Bubu are about 200 px wide, so 240 px between children is enough. Do not put more than five characters in one scene.

## Places

| Place | What is there | Free floor for characters |
|---|---|---|
| `house` | Outside the family home: house on the left (x 270 to 970), garden, tree on the right | anywhere; the car parks at x 1300 to 1500 |
| `livingroom` | window, picture, blue sofa on the right, lamp, round rug | whole width |
| `kitchen` | fridge on the left, counter, oven, window, door on the right | whole width |
| `bedroom` | two beds (pink left, blue right), window, toy shelves, rug | middle, x 500 to 1400 |
| `school` | blackboard, three desks, door | whole width |
| `shop` | three big shelves of colourful things | whole width |
| `park` | swing on the left, slide on the right, sandpit | x 700 to 1250 is clearest |
| `road` | a road across the screen with trees behind | on the road |
| `beach` | sea, sand, sandcastle on the left, umbrella and towel on the right | x 500 to 1300 |

Times: `day`, `sunset`, `night`. Rooms at `night` go dark blue with the moon in the window, which is right for bedtime scenes.

## Useful tricks

- **The family car:** `> car prop:familycar 1350,905 3`. To drive off: hide the passengers (`& papa hide` ...), then `> sfx whoosh` and `> car to 2500,905 2 steady`. To arrive: start it at `-500,905` and move it in. It faces right; `> car face left` turns it.
- **Pictures as props:** `> x prop:img:<name> 900 1.5`. Run `ls assets/img` for all of them. Household ones: pancakes, pan, pot, bread, milk, cheese, cookie, cake, birthdaycake, candle, spoon, basket, cart, list, key, book, pencil, crayon, palette, backpack, puzzle, teddy, ball, balloon, kite, bicycle, bus, toothbrush, tooth, bathtub, soap, bed, flashlight, raincloud, umbrella, boots, scarf, sunhat, glasses, bucket, shell, crab, tent, camera, party, gift, map.
- Pictures are placed by their bottom edge. Something on the kitchen counter sits at about y 565; on a school desk at about y 645.
- Pictures and props cannot talk; a character or the narrator speaks for them. Props accept `hop`, `shake`, `spin`, `hide`, `show`, `to`.
- **Carrying:** `> teddy on bubu` puts a prop on a character's head; `> teddy off` lets go. To stick something on a character's side or back instead, give an offset: `> list on papa -85,-70`.
- Give every prop a new name in each scene (`list`, `list2`...). A prop does not carry over from one scene to the next, so create it again.
- `thumb:` must copy part of one spoken line exactly, word for word.
- **A voice from another room:** `> papa at 1500` then `> papa hide`; he can speak while hidden; `> papa show` brings him in.
- The camera moves in on whoever speaks, so someone far to the side can be cut off for a moment; that is fine. Use `> cam wide` only when a wide or high view matters, then `> cam auto`.

## Every episode must

- Start with **something happening in the first 5 seconds**, no greetings. Plant **one small curious question** in the first 20 seconds (where did it go? what is that noise? who did it?) and answer it only near the end.
- Use **6 or 7 short scenes** in **at least 4 different places**.
- Have the narrator ask the viewer something at 2 scene ends.
- Use lots of small actions between lines (hop, jump, shake, nod, emote, sfx, fx, props moving).
- Show the family being kind to each other: nobody is mean, mistakes are forgiven, somebody says sorry or thank you.
- End with one kind lesson in one sentence, then a last small joke.
- Run 5 to 6 minutes: **620 to 700 spoken words**. If the build says it is under 5 minutes, add a short exchange or a `wait`.
- Header: `title`, `description`, `moral`, `tags`, `thumb` (part of a spoken line at the most colourful, exciting moment; it becomes the thumbnail and must not give away the answer), `pace: fast`, `speed: 1.12`, `outro` (one line teasing the next episode).
- Write for the voice engine: plain words, short lines under 110 characters, numbers as words, no invented spellings.

## Season 1

1. **Papa Makes Pancakes** – Papa flips a pancake and it never comes down. Where did it go?
2. **The Car That Would Not Start** – the family is off to the beach but the car only goes "click". What is wrong?
3. **Bubu's Wobbly Tooth** – Bubu's first loose tooth. When will it fall out?
4. **Ellie's Show and Tell** – something is wiggling inside Ellie's backpack. What is it?
5. **Grandpa's Treasure Map** – an old map with an X. What is the treasure?
6. **The Rainy Day** – the lights go out and a strange shape moves on the wall. What is it?
7. **Mama's Birthday Surprise** – can the family keep a secret until teatime?
8. **The Thing Under the Bed** – a "tick, tick" sound under Bubu's bed. What is it?
9. **A Day at the Beach** – somebody keeps taking Papa's sunhat. Who?
10. **The Lost Shopping List** – Papa lost the list. What were they supposed to buy?
