const fs=require('fs')
const {createCanvas,loadImage,GlobalFonts}=require('@napi-rs/canvas')
GlobalFonts.registerFromPath('../../../../assets/fonts/LilitaOne-Regular.ttf','Lilita')
const root='../../output/season-4/'
const time=n=>Math.floor(n/60)+':'+String(n%60).padStart(2,'0')
async function gallery(file,caption){
 const c=createCanvas(1440,5*445+100),g=c.getContext('2d')
 g.fillStyle='#142d44';g.fillRect(0,0,c.width,c.height)
 g.fillStyle='#ffedbc';g.font='48px Lilita';g.fillText('Hipi and the Little Whys',20,63)
 g.textAlign='right';g.font='30px Lilita';g.fillStyle='#ffce61';g.fillText('Season 4   /   '+caption,1416,58);g.textAlign='left'
 let playlist='#EXTM3U\n',list='# Hipi and the Little Whys · Season 4\n\n[Play in order](Season%204.m3u8) · [Poster gallery](Posters.jpg) · [Thumbnail gallery](Thumbnails.jpg)\n\n',total=0
 for(let i=0;i<10;i++){
  const id=String(i+1).padStart(2,'0'),dir='ep'+id+'/',{title,total:seconds}=require('./work/'+id+'/edit.json')
  const image=await loadImage(root+dir+file)
  let x=720*(i%2)+16,y=445*Math.floor(i/2)+90
  g.drawImage(image,x,y,688,387)
  g.fillStyle='#ffce61';g.font='23px Lilita';g.fillText(id,x+2,y+418)
  g.fillStyle='#fff6db';g.fillText(title,x+46,y+418,522);g.fillText(time(seconds),x+629,y+418)
  total+=seconds
  playlist+='#EXTINF:'+seconds+','+id+' '+title+'\n'+dir+'output.mp4\n'
  list+='## '+id+' · ['+title+']('+dir+'output.mp4)  '+time(seconds)+'\n\n[Poster]('+dir+'poster.jpg) · [Thumbnail]('+dir+'thumbnail.jpg) · [Original PNG]('+dir+'thumbnail.png) · [English captions]('+dir+'captions.en.srt)\n\n'
 }
 fs.writeFileSync(root+'Season 4.m3u8',playlist)
 // Keep README.md as the YouTube upload guide; write the file index separately.
 fs.writeFileSync(root+'index.md',list+'Total running time '+time(total)+'\n')
 fs.writeFileSync(root+caption+'.jpg',c.toBuffer('image/jpeg',93))
 console.log(caption,time(total))
}
gallery('poster.jpg','Posters').then(()=>gallery('thumbnail.jpg','Thumbnails')).catch(e=>{console.error(e);process.exit(1)})
