# टमाटर खाओ! 🍅😂 | Hindi Cartoon Comedy #Shorts

बाबा ने रोटी माँगी, बिटिया फिर बोली “टमाटर खाओ!” फिर मम्मी ने बताया कि बिटिया असल में क्या कह रही थी।

#HindiComedy #Cartoon #Shorts

## Reuse the village cast

Open `output/studio.html` offline to orbit the cast or scrub the 10-second animation. The MP4 includes the source reaction from frame 300 onward.

For another reel, use `"rig": "stick"` and `"set": "village"` in reel.json. Reuse these two exports in film.js.

```js
export {cast} from './village.js'
export {home} from './courtyard.js'
```

The shared modules live in `engine/snake3d`. Return `{day:true,cam,bihari,girl,mummy}` from `direct(t,talk)`. Use these same actor names for dialogue cues. Use `bowl:[pitch,roll]` in radians on Bihari and set his right hand position with `right.end`. Omit the bowl property for an empty hand. Set both end and elbow for the women's wrist jewellery. The recorded sound comes from source.mp4.

Rebuild from the repository root with `npm run snake3d -- reels/011-tamatar-khao`. Add `--viewer` for the offline studio. The cover uses frame 289.
