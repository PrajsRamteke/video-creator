# Tiny Wiggle TV · channel profile

Everything to paste into YouTube Studio > Customisation. Pictures are in this folder.

## Basic info

| Field | Value |
|---|---|
| Channel name | Tiny Wiggle TV |
| Handle | @TinyWiggleTV |
| Profile picture | `profile.png` (800 x 800, YouTube crops it to a circle) |
| Banner image | `banner.png` (2560 x 1440, name and characters sit inside the area phones show) |
| Video watermark | `watermark.png` (150 x 150, transparent corners) |

## Description (About)

```
Welcome to Tiny Wiggle TV! Fun, gentle 2D cartoons and learning songs for little kids.

Meet Noodle the Snake and his friends Pip the frog, Bibi the bird and Momo the turtle. In every story they go on a silly new adventure and learn something kind: sharing, helping, saying sorry and being a good friend.

Sing and learn with us too! ABC, numbers, colors, shapes, animal sounds and more, with big bright pictures and a happy beat.

New videos every day. Subscribe and wiggle along with us!
```

## Channel keywords (Settings > Channel > Basic info)

```
kids cartoon, cartoon for kids, kids songs, nursery rhymes, learning videos for toddlers, preschool learning, abc song, numbers song, colors song, moral stories for kids, bedtime stories, 2D animation, Noodle the Snake, Tiny Wiggle TV
```

## Settings to choose

- Settings > Channel > Advanced settings > Audience: **Yes, set this channel as made for kids**
- Country of residence: your country
- Video watermark: upload `watermark.png` (150 x 150). Display time: Entire video. As far as I know YouTube does not show watermarks on made-for-kids videos, so it may only appear if a video is not marked for kids
- Contact email: the new channel Gmail, not a personal or work address (it is shown publicly)

## Playlists to create

| Playlist | Episodes |
|---|---|
| Noodle the Snake: Stories | 1, 2, 10 and every new story |
| Learning Songs for Kids | 3, 4, 5, 6, 7, 8, 9 and every new song |

Later series get their own playlist under the same channel.

## Remaking the pictures

`node engine/brand.js` redraws both pictures. The channel name comes from `"channel"` in `show.json`.
