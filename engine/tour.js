// Travelling theatre locations. The foreground motion is evaluated at shot time so
// stills, independently encoded ranges and a full playback share a camera move.
const fs = require('fs'), path = require('path');
const { Image } = require('@napi-rs/canvas');
const names = 'platform canyon thimbles lagoon leaves windhill wings lanterns glasshouse gears postoffice scoops horn snowlift newsboat planets linens fireflies'.split(' ');
const images = new Map();
function scenery(c, place, t, cameraX, seed) {
  if (!images.has(place)) {
    const image = new Image();
    image.src = fs.readFileSync(path.join(__dirname,'../series/the-last-drawer/sets',place+'.jpg'));
    images.set(place,image);
  }
  const pan = 70 * Math.sin(t * 0.079 + seed) + (cameraX-960)*0.09;
  c.drawImage(images.get(place),-152+pan,-45,2224,1170);
}
// Background business gives the travelling shots their own rhythm.
function livingSet(c, place, t) {
  c.save();
  if (['lagoon','newsboat','fireflies'].includes(place)) {
    c.strokeStyle = place === 'fireflies' ? '#d5cf9b70' : '#c9f2df99';
    c.lineWidth = 3;
    for(let i=0;i<18;i++){
      const x = (i*197+t*(7+i%3))%2030-55, y=600+(i*23)%175;
      c.beginPath();c.ellipse(x,y,14+7*Math.sin(t*1.7+i),2,0,0,Math.PI);c.stroke();
    }
  } else if (place==='postoffice') {
    for(let i=0;i<3;i++) {
      const x=((t*73+i*685)%2210)-150, y=238+55*Math.sin(t*.8+i*2);
      c.save();c.translate(x,y);c.rotate(.13*Math.sin(t*1.1+i));
      c.fillStyle='#f2dab0';c.fillRect(-31,-17,62,34);c.strokeStyle='#9c6759';c.lineWidth=2;
      c.strokeRect(-31,-17,62,34);c.beginPath();c.moveTo(-30,-16);c.lineTo(0,4);c.lineTo(30,-16);c.stroke();c.restore();
    }
  } else if (place==='snowlift') {
    c.strokeStyle='#505974';c.lineWidth=4;c.beginPath();c.moveTo(-50,125);c.lineTo(2020,405);c.stroke();
    for(let i=0;i<3;i++) {
      const x=(t*62+i*740)%2200-150, y=125+(x+50)*280/2070;
      c.save();c.translate(x,y);c.rotate(.035*Math.sin(t+i));
      c.beginPath();c.moveTo(0,0);c.lineTo(0,40);c.stroke();
      c.fillStyle='#e5a561';c.beginPath();c.roundRect(-32,38,64,43,10);c.fill();c.stroke();c.restore();
    }
  } else if (place==='planets') {
    c.translate(1430,230);c.rotate(-.24);
    c.strokeStyle='#ffffbc66';c.lineWidth=2;c.beginPath();c.ellipse(0,0,179,56,0,0,Math.PI*2);c.stroke();
    const a=t*.32;c.fillStyle='#e9ab68';c.beginPath();c.arc(Math.cos(a)*179,Math.sin(a)*56,13,0,Math.PI*2);c.fill();
  } else if (place==='gears') {
    c.translate(287,233);c.rotate(t*.24);
    c.fillStyle='#a66c3b';c.strokeStyle='#e4b268';c.lineWidth=6;
    c.beginPath();
    for(let i=0;i<48;i++){const a=i*Math.PI/24,r=i%4<2?73:83;c[i?'lineTo':'moveTo'](r*Math.cos(a),r*Math.sin(a));}
    c.closePath();c.arc(0,0,49,0,Math.PI*2,true);c.fill('evenodd');c.stroke();
    for(let i=0;i<3;i++){c.rotate(Math.PI/3);c.fillRect(-50,-3,100,6);}
  }
  c.restore();
}
function atmosphere(c, place, t, seed) {
  livingSet(c, place, t);
  const glow = ['fireflies','lanterns','planets'].includes(place);
  const leaves = ['leaves','windhill','glasshouse','canyon'].includes(place);
  const spray = ['lagoon','newsboat','snowlift'].includes(place);
  const paper = ['postoffice','linens','thimbles','wings','platform','scoops'].includes(place);
  c.save();
  for(let i=0;i<(glow ? 24 : 10);i++) {
    const f = (t*(spray ? 40 : 24)+i*293+seed*33)%2300;
    const x = f-160, y = 155+(i*127)%550+36*Math.sin(i+t*0.8);
    c.save();c.translate(x,y);c.rotate(Math.sin(t*0.8+i)*0.8);
    c.globalAlpha = glow ? .35+.32*Math.sin(t*2+i) : .35;
    c.fillStyle = glow ? '#ffed87' : spray ? '#fcfcff' : leaves ? '#e0c86f' : '#fff2c9';
    c.beginPath();c.ellipse(0,0,glow ? 5 : leaves || paper ? 10 : 3,glow ? 5 : 3,0,0,2*Math.PI);c.fill();
    if(glow) {c.globalAlpha=.1;c.beginPath();c.arc(0,0,12,0,2*Math.PI);c.fill();}
    c.restore();
  }
  c.restore();
}
module.exports = { names, scenery, atmosphere };
