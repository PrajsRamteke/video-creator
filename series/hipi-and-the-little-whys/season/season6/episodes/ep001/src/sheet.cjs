const fs=require('node:fs'),{createCanvas,loadImage}=require('@napi-rs/canvas')
const [name,ids,sw='280',sc='4']=process.argv.slice(2)
const frames=ids.split(','),w=Number(sw),h=w*9/16,c=+sc
const can=createCanvas(w*c,h*Math.ceil(frames.length/c)),g=can.getContext('2d')
;(async()=>{for(let [i,f]of frames.entries()){let im=await loadImage('build/frames/f'+f+'.png'),x=i%c*w,y=Math.floor(i/c)*h;g.drawImage(im,x,y,w,h);g.fillStyle='#252141';g.fillRect(x,y,41,15);g.fillStyle='white';g.font='12px sans-serif';g.fillText((f/30).toFixed(1),x+3,y+12)}fs.writeFileSync('build/'+name+'.jpg',can.toBuffer('image/jpeg',93))})()
