# The Last Drawer

In the bottom drawer of a craft desk, a bell, a tape measure and a pencil run the smallest theatre in town. Every show opens with something going wrong. Kids can hear the sock before they see it, or guess what happens to a shadow before the friends move the light.

English-language 2D comedy for ages 4–8. Each episode runs four to five minutes and tells a complete story.

## The troupe

| Character | Wants | How the joke works |
| --- | --- | --- |
| Nib, a coral pencil | To put on a show worth seeing | She takes a drawing seriously enough to give a paper carrot an encore. Her first six moons came out potatoes. |
| Inch, a teal tape measure | To give everyone a precise answer | He can measure a blush, a dance or a minute. Catch him guessing and his tape slides back into its case. |
| Ding, a brass desk bell | To make every entrance feel important | He delivers tiny inconveniences in a grand stage voice. His best line often comes after everyone else has stopped talking. |

## Season one

1. **The Bell That Went Plop.** A sock muffles Ding on the morning of the Button Ball. The three friends audition lost noises, spot a pink heel and turn the offending plop into the second instrument of a duet.
2. **The Smallest Giant.** A pair of enormous ears covers Nib's paper moon. The troupe follows the shadow backstage and casts a bent clip as both the baby rabbit and its giant self.
3. **[One Ticket for Everybody](episodes/ep003/output/ep003-one-ticket-for-everybody.mp4).** A roll of tickets gets loose on the way to the lantern show. Inch tries to save every last inch of it.
4. **[The Applause Machine](episodes/ep004/output/ep004-the-applause-machine.mp4).** Ding builds a fan that claps for an empty stage. Its funniest discovery happens when the band goes quiet.
5. **[Please Return My Line](episodes/ep005/output/ep005-please-return-my-line.mp4).** Nib loses the last line of her play. The drawer sends back a railway line, a washing line and a queue.
6. **[The Letter That Came Home](episodes/ep006/output/ep006-the-letter-that-came-home.mp4).** Ding sends a thank-you letter to a stranger. It keeps finding him first.
7. **[The Scoop That Would Not Melt](episodes/ep007/output/ep007-the-scoop-that-would-not-melt.mp4).** A pink scoop escapes the cone race. A trail of fuzzy clues leads the troupe up a snowy mountain.
8. **[The Boat That Sailed Backwards](episodes/ep008/output/ep008-the-boat-that-sailed-backwards.mp4).** A newspaper boat keeps returning a birthday parcel to the wrong dock. The crew learns to read the wind.
9. **[The Clock That Lost a Beat](episodes/ep009/output/ep009-the-clock-that-lost-a-beat.mp4).** An extra click keeps tripping the dancers. The troupe follows the rhythm from the clocktower to a loose floorboard.
10. **[The Night the Stars Took the Train](episodes/ep010/output/ep010-the-night-the-stars-took-the-train.mp4).** The lanterns vanish before the last show of the tour. The smallest lights in the drawer help the troupe find its way home.

## Staging another episode

Open on the sound or shape that makes the problem strange. Bring the camera close enough for a child to spot the clue, then hold through a reaction. Let one of the objects use its real physical property to resolve the mystery. Save a small consequence for the final joke.

The original eight-bar plucked theme is the `drawer` music cue. Leave space around a sound that the audience needs to identify. Use the `ballroom`, `cubbies`, `spoolhall`, `paperbay`, `lamproom` and `theatre` sets. The art lives in `engine/drawer.js` and voices are assigned in `show.json`.

Write `episodes/epNNN/episode.txt` in the existing dialogue screenplay format. From the project root, run `node engine/build.js N --series=the-last-drawer --sheet=4,45,90,135,180,230` to check the timed cut and frames. Drop the sheet flag to render the final MP4, thumbnail and upload copy.

Episodes 3–10 take the troupe on tour. The eighteen painted locations live in `sets/`. The tour screenplays cue cuts, travelling shots and prop movements directly. For the tour cast, `delivery: tour` selects the voices in `tourVoices` and keeps sentence punctuation intact during synthesis.
