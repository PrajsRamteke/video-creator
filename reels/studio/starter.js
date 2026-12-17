// Replace the demonstration beat and draw topic-specific action before rendering.
module.exports = {
  title: 'What if your shadow ran away?',
  host: 'female',
  beats: [
    {say:'What if your|shadow ran away?', scene:'escape', set:'sunset', move:'reveal', word:4, fx:'whoosh'}
  ],
  art(k,b){
    const {oval,person,smooth,ink}=k
    if(b.scene==='escape'){
      const run=smooth(b.dt,-.1,.55)
      oval(430+510*run,1380,190-75*run,42,ink)
      person(430,1380,1.55,run,1)
    } else throw Error('Draw scene '+b.scene)
  }
}
