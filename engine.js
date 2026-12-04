import {imageFrom,gifDecode,expand,clipsFrom,gridPoint} from './media.js';
export const ZOMBIES={zombie:'Browncoat',cone:'Conehead',bucket:'Buckethead',football:'Football',newspaper:'Newspaper',pole:'Pole Vaulter',dancer:'Dancing Zombie',imp:'Imp'};
export const FARM_ZOMBIE_VOICES={normal:['groan','groan2','groan3','groan4','groan5','groan6'],special:['lowgroan','lowgroan2']};
export const NPC_FRAMING={x:260,y:925,height:850};
const SMALL_NPC_FRAMING={
 jay:{height:520,y:650},plum:{height:475,y:640},lex:{height:375,y:625},
 farmnpc:{height:500,y:655},barry:{height:505,y:655},c:{height:740,y:850},penny:{height:330,y:605},driver:{height:540,y:645}
};
export function npcFraming(id){return {...NPC_FRAMING,...SMALL_NPC_FRAMING[id]};}
export const NPC_PRESETS={
 driver:{name:'Zomboss Driver',clips:{entrance:'swell',idle:'idle',talk:'drive',special:'laugh',outro:'idle'}},
 penny:{name:'Penny',clips:{entrance:'idle',idle:'idle',talk:'smalltalk',special:'crazy',outro:'idle'}},
 farmnpc:{name:'Basic Zombie (Zombie Farm)',clips:{entrance:'idle',idle:'idle',talk:'talk',special:'talk',outro:'idle'}},
 davearth:{name:'Temple Dave (Davearth)'},
 flowery:{name:'Flowery'},braveclassic:{name:'Brave Dave (classic)'},
 jay:{name:'Jay'},plum:{name:'Plum'},
 lex:{name:'Lex',clips:{entrance:'engage',idle:'idle',talk:'clickgiggle',special:'clickburp',outro:'walksad'}}
};
export const PLANTS={
 snowpea:{name:'Snow Pea',actor:'snowpea',height:88,cost:175,shot:'pea',sound:'throw',rate:1.4},
 chomper:{name:'Chomper',actor:'chomper',height:100,cost:150},
 squash:{name:'Squash',actor:'squash',height:85,cost:50},
 tallnut:{name:'Tall-nut',actor:'tallnut',height:120,cost:125},
 scaredy:{name:'Scaredy-shroom',actor:'scaredy',height:72,cost:25,shot:'puff',sound:'puff',rate:1.5},
 hypno:{name:'Hypno-shroom',actor:'hypno',height:58,cost:75},sunflower:{name:'Sunflower',actor:'sunflower',height:90,cost:50},repeater:{name:'Repeater',actor:'pea',height:88,cost:200,sound:'throw',rate:1.4,shot:'pea'},pea:{name:'Peashooter',actor:'single',height:88,cost:100,sound:'throw',rate:1.4,shot:'pea'},nut:{name:'Wall-nut',actor:'nut',height:86,cost:50},puff:{name:'Puff-shroom',actor:'puff',height:53,cost:0,sound:'puff',rate:1.5,shot:'puff'},sea:{name:'Sea-shroom',actor:'sea',height:52,cost:0,sound:'puff',rate:1.5,shot:'puff'},sunshroom:{name:'Sun-shroom',actor:'sunshroom',height:54,cost:25},fume:{name:'Fume-shroom',actor:'fume',height:84,cost:75,sound:'fume',rate:1.5,shot:'fume'},cabbage:{name:'Cabbage-pult',actor:'cabbage',height:94,cost:100,sound:'kernelpult',rate:2.2,shot:'cabbage'},corn:{name:'Kernel-pult',actor:'corn',height:94,cost:100,sound:'kernelpult',rate:2.2,shot:'corn'},melon:{name:'Melon-pult',actor:'melon',height:94,cost:300,sound:'kernelpult2',rate:2.2,shot:'melon'},pot:{name:'Flower pot',actor:'pot',height:42,cost:25},lily:{name:'Lily pad',actor:'lily',height:68,cost:25}};
export const LAWNS={day:'Day lawn',night:'Night lawn',roof:'Day roof',nightroof:'Night roof',pool:'Day pool',fog:'Night pool',custom:'Custom lawn'};
export function makeGrid(lawn){let rows=['pool','fog'].includes(lawn)?6:5;return{rows,cols:9,roof:lawn==='roof'||lawn==='nightroof',points:lawn==='roof'||lawn==='nightroof'?[{x:250,y:205},{x:980,y:85},{x:980,y:560},{x:250,y:575}]:[{x:250,y:85},{x:980,y:85},{x:980,y:575},{x:250,y:575}]};}
export function defaultState(){return{app:'Lawn NPC Studio',version:1,mode:'npc',plant:{actor:'single',ability:'shooter',zombies:3,height:88},interpolate:true,mowers:true,lawn:'day',customLawn:null,grid:makeGrid('day'),plants:[],boss:{actor:'boss',clip:'head_idle',x:930,y:565,height:450,flip:false,path:[],abilities:[]},seedbank:['repeater','pea','nut'],projectiles:{},npc:{name:'Crazy Dave',actor:'dave',...NPC_FRAMING,flip:false,roles:{entrance:{actor:'dave',clip:'enter',seconds:0},idle:{actor:'dave',clip:'idle',seconds:0},talk:{actor:'dave',clip:'smalltalk',seconds:0},special:{actor:'dave',clip:'crazy',seconds:0},outro:{actor:'dave',clip:'leave',seconds:0}},skin:null,partSwaps:{},lines:[{text:'Welcome to my totally normal lawn!',seconds:3.5,special:false},{text:'Need a new neighbor? That is what this thing is for.',seconds:4.5,special:true}],bubble:{x:300,y:40,w:430,h:260}},camera:{plant:{x:620,y:300,zoom:1},npc:{x:550,y:300,zoom:1},boss:{x:620,y:300,zoom:1},animate:false,end:{x:620,y:300,zoom:1}},sceneMusic:{npc:{id:'npc-theme',name:'NPC theme'},boss:{id:'boss-theme',name:'Boss theme'},plant:{id:'boss-theme',name:'Boss theme'}},audio:{music:{id:'npc-theme',name:'NPC theme'},musicVolume:.35,musicOffset:0,musicLoop:true,sfxVolume:.55,voiceVolume:.65,enabled:true,voiceMode:'shuffle',voiceGap:.2,normal:['crazydaveshort1','crazydaveshort2','crazydaveshort3'],special:['crazydavecrazy'],custom:[]},records:{},audioRecords:{},seed:417};}
const canvas=(w,h)=>{let c=document.createElement('canvas');c.width=w;c.height=h;return c;};
export class Studio{
 constructor(stage,state){this.canvas=stage;this.ctx=stage.getContext('2d');this.state=state;this.actors=new Map();this.images={};this.audioBuffers=new Map();this.nodes=[];this.boundsCache=new Map();this.tintActor=null;this.hitboxes=[];}
 async init(){this.manifest=await(await fetch('assets/manifest.json')).json();this.font=await(await fetch('assets/font.json')).json();await Promise.all(['BrianneTod16.png','bubble.png','ProjectilePea.png','FlagMeter.png','SeedPacket_Larger.png','SeedBank.png','SunBank.png','FlagMeterLevelProgress.png','ShovelBank.png'].map(async n=>{try{this.images[n]=await imageFrom('assets/'+n);}catch{}}));let atlas=this.images['BrianneTod16.png'];if(atlas){let c=canvas(atlas.width,atlas.height),x=c.getContext('2d');x.drawImage(atlas,0,0);let pixels=x.getImageData(0,0,c.width,c.height);for(let i=0;i<pixels.data.length;i+=4){let alpha=pixels.data[i+3]*Math.max(pixels.data[i],pixels.data[i+1],pixels.data[i+2])/255;pixels.data[i]=32;pixels.data[i+1]=34;pixels.data[i+2]=21;pixels.data[i+3]=alpha;}x.putImageData(pixels,0,0);this.fontAtlas=c;}
 await Promise.all(Object.keys(this.manifest.lawns).map(async k=>this.images[k]=await imageFrom('assets/'+this.manifest.lawns[k])));await Promise.all(['dave','single','pea','nut','puff','fume','sea','sunshroom','cabbage','corn','melon','pot','lily','boss','zombie','fireball','iceball','bravedave','slobbob','c','barry','sunflower','sun','mower','poolcleaner','roofcleaner',...Object.keys(NPC_PRESETS),...Object.keys(ZOMBIES).filter(id=>!['zombie','cone','bucket'].includes(id)),...['snowpea','chomper','squash','tallnut','scaredy','hypno']].map(id=>this.actor(id)));this.effects=await(await fetch('assets/effects.json')).json();this.effectImages={};await Promise.all(Object.values(this.effects).flatMap(e=>Object.entries(e.assets).map(async([key,file])=>this.effectImages[file]=await imageFrom('assets/'+file))));await Promise.all(['cabbage','corn','melon','puff'].map(async k=>this.images['projectile-'+k]=await imageFrom('assets/projectile-'+k+'.png')));await this.restore();
 await Promise.allSettled(Object.keys(this.manifest.sounds)
  .filter(id=>/^(crazydave|brave_dave_|slob-bob-|c-voice-|barry-voice-|flowery-|jay-voice-|plum-voice-|groan|lowgroan|lex-|penny-voice-|evillaugh)/.test(id))
  .concat(this.state.audio.normal,this.state.audio.special)
  .map(id=>this.audioBuffer(id)));
 return this;}
 async actor(id){if(this.actors.has(id))return this.actors.get(id);let rec=this.state.records[id],data=rec?.data;if(!rec){let file=this.manifest.actors[id];if(!file)throw Error('Unknown actor '+id);data=await(await fetch('assets/'+file)).json();}let actor;
 if(rec&&rec.kind!=='reanim'){let response=await fetch(rec.url);if(rec.kind==='gif')actor={...await gifDecode(await response.arrayBuffer()),id,name:rec.name};else{let image=await imageFrom(rec.url);actor={id,name:rec.name,kind:'image',image,w:image.width,h:image.height,duration:1};}actor.clips=[{name:'Full animation',start:0,end:0}];}
 else{let images={};await Promise.all(Object.entries(data.assets).map(async([key,im])=>images[key]=await imageFrom(rec?im.url:'assets/'+im.file)));actor={id,name:rec?.name||NPC_PRESETS[id]?.name||ZOMBIES[id]||({dave:'Crazy Dave',bravedave:'Brave Dave',slobbob:'Slob Bob',c:'C',barry:'Barry',boss:'Zomboss',driver:'Zomboss driver',single:'Peashooter',pea:'Repeater'}[id]||id),kind:'reanim',data,images,clips:data.poses?data.clips:clipsFrom(data),fps:['dave','bravedave','barry','slobbob'].includes(id)?12:data.fps,frames:data.poses||expand(data)};}
 if(id==='dave'){let grab=actor.clips.find(c=>c.name==='grab');if(grab)actor.clips.push({...grab,name:'bungee_grab'});}this.actors.set(id,actor);return actor;}
 async restore(){if(this.state.npc.actor==='farmnpc'){for(const kind of ['normal','special'])if(this.state.audio[kind].some(key=>key.startsWith('farmnpc-voice-')))this.state.audio[kind]=[...FARM_ZOMBIE_VOICES[kind]];}for(const effect of this.state.audio.custom)if(effect.bungee)effect.id="bungee_scream";for(let id of Object.keys(this.state.records))await this.actor(id);for(let [id,p]of Object.entries(this.state.projectiles||{}))if(p.url)this.images['custom-projectile-'+id]=await imageFrom(p.url);if(this.state.customLawn)this.images.custom=await imageFrom(this.state.customLawn);if(this.state.npc.skin)await this.retexture(this.state.npc.skin);await this.applyPartSwaps();}
 clip(actor,name){return actor.clips?.find(c=>c.name===name)||actor.clips?.find(c=>/full_idle|idle/.test(c.name))||actor.clips?.[0];}
 clipSeconds(slot){let a=this.actors.get(slot.actor);if(!a)return 1;if(slot.seconds>0)return slot.seconds;if(a.kind==='gif')return a.duration;if(a.kind==='image')return 1;let c=this.clip(a,slot.clip);return(c.end-c.start+1)/a.fps;}
 sequence(){let n=this.state.npc,t=0,out=[];let intro=this.clipSeconds(n.roles.entrance);out.push({type:'entrance',label:'Entrance',start:t,duration:intro});t+=intro;out.push({type:'idle',label:'Idle',start:t,duration:.35});t+=.35;for(let [index,line]of n.lines.entries()){
  const type=line.special?'special':'talk';
  const audio=this.state.audio;
  const speakerSlot=['partner','top'].includes(line.speaker)&&n[line.speaker]?line.speaker:'primary';
  const speaker=speakerSlot==='primary'?n:n[speakerSlot];
  const pool=(speakerSlot==='primary'?audio:speaker.voices)[line.special?'special':'normal'];
  const voice=audio.enabled?this.voiceChoice(pool,index):null;
  const talkDuration=this.clipSeconds(speaker.roles[type]);
  const voiceDuration=this.audioBuffers.get(voice)?.duration||0;
  const duration=Math.max(.3,Number(line.seconds)||3,talkDuration,voiceDuration);
  out.push({type,label:n.partner||n.top?speaker.name:'Line '+(index+1),index,start:t,duration,line,voice,voiceDuration,talkDuration,speakerSlot});
  t+=duration;
 }out.push({type:'outro',label:'Outro',start:t,duration:this.clipSeconds(n.roles.outro)});return out;}
 duration(){return this.state.mode!=='npc'?10:this.sequence().reduce((n,x)=>n+x.duration,0);}
 phase(t){let q=this.sequence();return q.find(p=>t>=p.start&&t<p.start+p.duration)||q.at(-1);}
 camera(t){let s=this.state,cam=s.camera[s.mode];if(s.mode==='boss'&&s.camera.animate){let k=Math.max(0,Math.min(1,t/this.duration()));k=k*k*(3-2*k);return{x:cam.x+(s.camera.end.x-cam.x)*k,y:cam.y+(s.camera.end.y-cam.y)*k,zoom:cam.zoom+(s.camera.end.zoom-cam.zoom)*k};}return cam;}
 worldPoint(p,t=0){let c=this.camera(t);return{x:(p.x-400)/c.zoom+c.x,y:(p.y-300)/c.zoom+c.y};}
 frame(actor,clip,time,once=false){if(actor.kind==='gif'){let t=once?Math.min(time,actor.duration-.001):((time%actor.duration)+actor.duration)%actor.duration;return actor.frames.find(f=>t>=f.start&&t<f.start+f.duration)?.image||actor.frames.at(-1).image;}if(actor.kind==='image')return actor.image;let c=this.clip(actor,clip),length=c.end-c.start+1,f=once?Math.min(length-1,Math.max(0,Math.floor(time*actor.fps))):Math.floor(Math.max(0,time)*actor.fps)%length;let current=actor.frames[c.start+f]||[];if(!this.state.interpolate)return current;let phase=Math.max(0,time)*actor.fps,weight=phase-Math.floor(phase),next=actor.frames[c.start+(once?Math.min(length-1,f+1):(f+1)%length)]||[],map=new Map(next.map(p=>[p.id,p]));return current.map(p=>{let q=map.get(p.id);return q&&q.asset===p.asset?{...p,m:p.m.map((v,i)=>v+(q.m[i]-v)*weight),alpha:p.alpha+(q.alpha-p.alpha)*weight}:p;});}
 bounds(actor,clip){if(actor.kind!=='reanim')return{x:0,y:0,w:actor.w,h:actor.h};let key=actor.id+':'+clip;if(this.boundsCache.has(key))return this.boundsCache.get(key);let c=this.clip(actor,clip),minX=Infinity,minY=Infinity,maxX=-Infinity,maxY=-Infinity;for(let f=c.start;f<=c.end;f++)for(let p of actor.frames[f]||[]){let im=actor.images[p.asset];if(!im)continue;let [a,b,c,d,x,y]=p.m;for(let [u,v]of[[0,0],[im.width,0],[0,im.height],[im.width,im.height]]){let xx=a*u+c*v+x,yy=b*u+d*v+y;minX=Math.min(minX,xx);minY=Math.min(minY,yy);maxX=Math.max(maxX,xx);maxY=Math.max(maxY,yy);}}let result=Number.isFinite(minX)?{x:minX,y:minY,w:maxX-minX,h:maxY-minY}:{x:0,y:0,w:100,h:100};this.boundsCache.set(key,result);return result;}
 drawActor(id,clip,t,x,y,height,flip=false,options={}){let a=this.actors.get(id);if(!a)return;let ctx=this.ctx,ref=options.anchorClip||clip,box=this.bounds(a,ref),scale=height/Math.max(1,box.h);ctx.save();ctx.translate(x,y);ctx.scale(scale*(flip?-1:1),scale);ctx.translate(-box.x-box.w/2,-box.y-box.h);let frame=this.frame(a,clip,t,options.once);if(['single','pea'].includes(id)&&clip==='shooting'){let full=this.clip(a,'full_idle'),body=a.frames[full.start+Math.floor(Math.max(0,t)*a.fps)%(full.end-full.start+1)]||[],ids=new Set(frame.map(p=>p.id));frame=[...body.filter(p=>!ids.has(p.id)),...frame].sort((a,b)=>a.id-b.id);}if(id==='slobbob'&&a.kind==='reanim'){let talk=/talk|blah/.test(clip),special=/crazy|mediumtalk/.test(clip),sequence=special?[2,4,6,3,5,6]:[1,2,1,3,2,5,1];frame=frame.map(p=>/CRAZYDAVE_MOUTH[1-6]$/.test(p.asset)?{...p,asset:'IMAGE_REANIM_CRAZYDAVE_MOUTH'+((talk||special)?sequence[Math.floor(t*5)%sequence.length]:1)}:p);}if(a.kind==='reanim'){let images=id==='dave'&&this.tintActor?this.tintActor.images:a.images;for(let p of frame){const plumPose=id==='plum'&&p.asset==='head'?this.mouthPose(clip,t):0;let im=images[plumPose?'head-speaking':p.asset];if(!im)continue;if(options.zombie){let n=p.name.toLowerCase();if(/bucket/.test(n)&&options.zombie!=='bucket')continue;if(/cone|trafficcone/.test(n)&&options.zombie!=='cone')continue;if(/screen|door|flag|newspaper|ladder|pole|football|digger|butter|splat|yuck|duck|water|mustache|future|sunglass|super/.test(n))continue;}ctx.save();ctx.globalAlpha*=p.alpha;ctx.transform(...p.m);ctx.drawImage(im,0,0);if(plumPose)this.drawPlumMouth(plumPose);if(id==='jay'&&p.asset==='mouth')this.drawJayMouth(clip,t);ctx.restore();}}else ctx.drawImage(frame,0,0);ctx.restore();if(options.hitbox)this.hitboxes.push({type:options.hitbox,x:x-box.w*scale/2,y:y-height,w:box.w*scale,h:height});}
 drawPlumMouth(pose){
  const ctx=this.ctx,depth=[0,4,9,13][pose];
  ctx.fillStyle='#211817';
  ctx.strokeStyle='#211817';
  ctx.lineWidth=2.1;
  ctx.lineJoin='round';
  ctx.beginPath();
  ctx.moveTo(54,108);
  ctx.bezierCurveTo(62,96,74,88,83,93);
  ctx.quadraticCurveTo(92,97,87,104);
  ctx.quadraticCurveTo(80,96+depth,71,99+depth);
  ctx.quadraticCurveTo(61,103+depth*.3,54,108);
  ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle='#fff';
  ctx.beginPath();
  ctx.moveTo(65,98);ctx.quadraticCurveTo(74,92,81,94);
  ctx.quadraticCurveTo(79,98,70,100);ctx.closePath();ctx.fill();
 }
 drawJayMouth(clip,time){
  const pose=this.mouthPose(clip,time);
  if(!pose)return;
  const ctx=this.ctx;
  ctx.fillStyle='#282520';
  ctx.beginPath();ctx.ellipse(38,30,pose===2?4:9,pose===1?2.6:5,-.23,0,Math.PI*2);ctx.fill();
  if(pose===3){ctx.fillStyle='#d8858a';ctx.beginPath();ctx.ellipse(38,32,4,1.5,0,0,Math.PI*2);ctx.fill();}
 }
 mouthPose(clip,time){
  return ['smalltalk','crazy'].includes(clip)?[0,1,2,1,3,1,0][Math.floor(time*12)%7]:0;
 }
 drawText(text,x,y,width,size=22){let scale=size/23,space=5*scale,lineHeight=size*1.2,cx=x,cy=y;const measure=s=>[...s].reduce((n,ch)=>{let i=this.font.chars.indexOf(ch);return n+(ch===' '?5:i>=0?this.font.widths[i]||10:12)*scale;},0);
 for(let word of text.split(/(\s+)/)){if(word.includes('\n')){cx=x;cy+=lineHeight;if(!word.trim())continue;}if(cx>x&&cx+measure(word)>x+width){cx=x;cy+=lineHeight;}for(let ch of word){if(ch==='\n')continue;if(ch===' '){cx+=space;continue;}let i=this.font.chars.indexOf(ch),r=this.font.rects[i];if(r&&this.fontAtlas){this.ctx.drawImage(this.fontAtlas,...r,cx,cy,r[2]*scale,r[3]*scale);cx+=(this.font.widths[i]||r[2])*scale;}else{this.ctx.font=size+'px sans-serif';this.ctx.fillStyle='#202215';this.ctx.fillText(ch,cx,cy+size*.8);cx+=this.ctx.measureText(ch).width;}}}return cy-y+lineHeight;}
 isLaneShot(shot){return ['pea','puff','fume'].includes(shot.shot)&&shot.path!=='lobbed';}
 laneTravel(shot){
  if(shot.shot==='fume')return {speed:470,range:300};
  if(shot.shot==='puff')return {speed:600,range:285};
  return {speed:680,range:Infinity};
 }
 drawParticle(key,age){
  const effect=this.effects[key];
  const frame=effect?.frames[Math.floor(age*effect.fps)];
  for(const part of frame||[]){
   const image=this.effectImages[effect.assets[part.asset]];
   if(!image)continue;
   this.ctx.save();
   this.ctx.globalAlpha*=part.alpha;
   this.ctx.transform(...part.m);
   if(part.crop)this.ctx.drawImage(image,...part.crop,0,0,part.crop[2],part.crop[3]);
   else this.ctx.drawImage(image,0,0);
   this.ctx.restore();
  }
 }
 bossImpact(shot){
  if(!this.isLaneShot(shot)){
   const time=shot.t+shot.duration;
   const boss=this.bossAt(time);
   return {time,x:boss.x-51,y:boss.y-100};
  }
  const {grid,boss}=this.state;
  const actor=this.actors.get(boss.actor);
  if(!actor)return null;
  const q=gridPoint(grid,(shot.p.col+.5)/grid.cols,(shot.p.row+.5)/grid.rows);
  const startX=q.x+32,y=q.y-24;
  const bounds=this.bounds(actor,boss.clip);
  const halfWidth=bounds.w*boss.height/Math.max(1,bounds.h)/2;
  const {speed,range}=this.laneTravel(shot);
  const last=Math.min(this.duration(),shot.t+Math.min(1420-startX,range)/speed);
  for(let time=shot.t;time<=last;time+=1/120){
   const position=this.bossAt(time);
   const x=startX+(time-shot.t)*speed;
   if(Math.abs(x-position.x)<=halfWidth&&y>=position.y-boss.height&&y<=position.y)return {time,x,y};
  }
  return null;
 }
 shots(){let out=[],s=this.state;if(s.mode==='plant'){if(s.plant.ability==='producer')return out;let p={row:2,col:2,type:s.plant.actor};for(let t=.6;t<10;t+=1.3)out.push({t,p,shot:s.plant.ability==='lobber'?'cabbage':'pea',sound:s.plant.ability==='lobber'?'kernelpult':'throw',duration:s.plant.ability==='lobber'?.9:.62});return out;}for(let p of s.plants){let def=PLANTS[p.type]||{actor:p.type,shot:'pea',sound:'throw',rate:1.6};let custom=s.projectiles?.[p.type];if(!def.shot&&!custom)continue;let path=custom?.path||(['cabbage','corn','melon'].includes(def.shot)?'lobbed':'straight');let base=.32+(p.row*.11+p.col*.09)% .5;for(let t=base;t<10;t+=def.rate){out.push({t,p,shot:def.shot,sound:def.sound,custom,path,duration:path==='lobbed'?.9:.62});if(p.type==='repeater'&&t+.17<10)out.push({t:t+.17,p,shot:def.shot,sound:def.sound,custom,path,duration:path==='lobbed'?.9:.62});}}return out;}
 grid(ctx){let g=this.state.grid;ctx.save();ctx.lineWidth=1.3;ctx.strokeStyle='#f6ef9bb0';for(let i=0;i<=g.cols;i++){let a=gridPoint(g,i/g.cols,0),b=gridPoint(g,i/g.cols,1);ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}for(let i=0;i<=g.rows;i++){let a=gridPoint(g,0,i/g.rows);ctx.beginPath();ctx.moveTo(a.x,a.y);for(let j=1;j<=g.cols;j++){let b=gridPoint(g,j/g.cols,i/g.rows);ctx.lineTo(b.x,b.y);}ctx.stroke();}if(this.state.lawn==='custom'){for(let p of g.points){ctx.fillStyle='#f4cf65';ctx.fillRect(p.x-6,p.y-6,12,12);}let p=gridPoint(g,.5,.5);ctx.fillStyle='#f4cf65';ctx.beginPath();ctx.arc(p.x,p.y,8,0,7);ctx.fill();}ctx.restore();}
 drawNpcParticipant(npc,phase,t,side='primary'){
  const partner=side==='partner', top=side==='top';
  const speaking=phase.line&&(phase.speakerSlot||'primary')===side;
  let local=Math.max(0,t-phase.start);
  let type=phase.line?(speaking&&local<phase.talkDuration?phase.type:'idle'):phase.type;
  if(phase.line&&type==='idle')local=speaking?Math.max(0,local-phase.talkDuration):t;
  const slot=npc.roles[type]||npc.roles.idle;
  const progress=Math.min(1,Math.max(0,(t-phase.start)/phase.duration));
  const enters=phase.type==='entrance';
  const leaves=phase.type==='outro'&&(side!=='primary'||['braveclassic','farmnpc','penny'].includes(slot.actor));
  if(leaves&&progress>=1)return;
  const right=partner||(!top&&npc.x>this.camera(t).x);
  const direction=right?1:-1;
  const entryX=enters?direction*480*(1-progress)**3:0;
  const exitX=leaves?direction*520*(Math.max(0,progress-.55)/.45)**2:0;
  const cam=this.camera(t);
  const framing=npcFraming(npc.actor);
  const facesLeft=['penny','farmnpc','driver'].includes(slot.actor);
  const autoFlip=top?false:right!==facesLeft;
  const x=top?cam.x:(partner?2*cam.x-NPC_FRAMING.x:npc.x)+entryX+exitX;
  const y=top?cam.y+(-120+(enters?-165*(1-progress)**3:0)+(leaves?-165*progress**2:0))/cam.zoom:partner?framing.y:npc.y;
  const height=top?145/cam.zoom:partner?framing.height:npc.height;
  this.drawActor(slot.actor,slot.clip,local,x,y,height,
   autoFlip!==(side==='primary'&&Boolean(npc.flip)),{
    anchorClip:slot.actor===npc.roles.idle.actor?npc.roles.idle.clip:slot.clip,
    once:type!=='idle',hitbox:side==='primary'?'npc':undefined
   });
 }
 draw(t=0,editor=true){let bossDamage=0;let ctx=this.ctx,s=this.state;ctx.clearRect(0,0,800,600);ctx.fillStyle='#18381c';ctx.fillRect(0,0,800,600);let cam=this.camera(t);ctx.save();ctx.translate(400,300);ctx.scale(cam.zoom,cam.zoom);ctx.translate(-cam.x,-cam.y);let bg=this.images[s.lawn];if(bg){if(s.lawn==='custom'){let k=Math.max(1400/bg.width,600/bg.height);ctx.drawImage(bg,(1400-bg.width*k)/2,(600-bg.height*k)/2,bg.width*k,bg.height*k);}else ctx.drawImage(bg,0,0);}this.hitboxes=[];if(s.mode!=='npc'&&s.mowers!==false)this.drawMowers(t);
 if(s.mode==='npc'){
  const phase=this.phase(t);
  this.drawNpcParticipant(s.npc,phase,t);
  if(s.npc.partner)this.drawNpcParticipant(s.npc.partner,phase,t,'partner');
  if(s.npc.top)this.drawNpcParticipant(s.npc.top,phase,t,'top');
 }
 else if(s.mode==='plant'){this.mockup(t,editor);}else{let shots=this.shots();let ordered=[...s.plants].sort((a,b)=>a.row-b.row||a.col-b.col);for(let p of ordered){let q=gridPoint(s.grid,(p.col+.5)/s.grid.cols,(p.row+.5)/s.grid.rows),def=PLANTS[p.type]||{actor:p.type,height:p.height||90},height=(p.height||def.height)*.95;ctx.save();ctx.fillStyle='#14250e45';ctx.beginPath();ctx.ellipse(q.x,q.y+29,26,9,0,0,7);ctx.fill();ctx.restore();if(['roof','nightroof'].includes(s.lawn)&&p.type!=='pot')this.drawActor('pot','idle',t,q.x+14,q.y+22,80);if(['pool','fog'].includes(s.lawn)&&[2,3].includes(p.row)&&!['lily','sea'].includes(p.type))this.drawActor('lily','idle',t,q.x,q.y+48,68);let a=this.actors.get(def.actor),idle=a?.clips.find(c=>/full_idle/.test(c.name))?.name||a?.clips.find(c=>c.name==='idle')?.name||a?.clips[0]?.name,windup=p.type==='repeater'?.14:.30,shot=shots.find(v=>v.p===p&&t>=v.t-windup&&t<v.t),attack=a?.clips.find(c=>/^(shooting|attack|shoot)$/.test(c.name)),clip=shot&&attack?attack.name:idle,local=shot&&attack?Math.max(0,(t-shot.t+windup)/windup)*(attack.end-attack.start)/a.fps:t+p.row*.12;this.drawActor(def.actor,clip,local,q.x,q.y+(['roof','nightroof'].includes(s.lawn)?4:height/2),height,false,{anchorClip:idle,once:!!shot,hitbox:'plant:'+p.id});}
 const impacts=shots.map(v=>this.bossImpact(v));bossDamage=impacts.filter(p=>p&&t>=p.time).length; let boss=this.bossAt(t),hit=impacts.some(p=>p&&t>=p.time&&t<p.time+.09);ctx.save();this.drawActor(boss.actor,boss.clip,t,boss.x,boss.y,boss.height,boss.flip,{hitbox:'boss'});if(hit){ctx.save();ctx.globalAlpha=.18;ctx.filter='brightness(0) invert(1)';this.drawActor(boss.actor,boss.clip,t,boss.x,boss.y,boss.height,boss.flip);ctx.restore();}ctx.restore();
 for(let [index,v]of shots.entries()){let dt=t-v.t,straight=this.isLaneShot(v);if(dt<0||(impacts[index]&&t>=impacts[index].time)||(!straight&&dt>v.duration))continue;let k=dt/v.duration,q=gridPoint(s.grid,(v.p.col+.5)/s.grid.cols,(v.p.row+.5)/s.grid.rows);const travel=this.laneTravel(v);const x=straight?q.x+32+dt*travel.speed:q.x+24+(boss.x-q.x-75)*k;const y=straight?q.y-24:q.y-14+(boss.y-100-q.y)*k-(v.path==='lobbed'?Math.sin(Math.PI*k)*145:0);if(straight&&(x>1420||dt*travel.speed>travel.range))continue;ctx.save();ctx.translate(x,y);if(v.path==='lobbed')ctx.rotate(k*9);if(v.shot==='fume'&&!v.custom?.url){this.drawParticle('FumeCloud',dt);ctx.restore();continue;}let im=v.custom?.url?this.images['custom-projectile-'+v.p.type]:v.shot==='pea'?this.images['ProjectilePea.png']:this.images['projectile-'+v.shot];if(im){let h=v.shot==='melon'?30:v.shot==='cabbage'?26:v.shot==='puff'?24:18,w=h*im.width/im.height;ctx.drawImage(im,-w/2,-h/2,w,h);}ctx.restore();}
 for(let [index,v]of shots.entries()){const impact=impacts[index];if(!impact)continue;let age=t-impact.time;if(age<0)continue;let key=({pea:'PeaSplat',puff:'PuffSplat',cabbage:'CabbageSplat',corn:'ButterSplat',melon:'MelonImpact'})[v.shot],fx=this.effects[key],frame=fx?.frames[Math.floor(age*fx.fps)];if(!frame)continue;let q=gridPoint(s.grid,(v.p.col+.5)/s.grid.cols,(v.p.row+.5)/s.grid.rows);ctx.save();ctx.translate(impact.x,impact.y);for(let p of frame){let file=fx.assets[p.asset],im=this.effectImages[file];if(!im)continue;ctx.save();ctx.globalAlpha=p.alpha;ctx.transform(...p.m);if(p.crop)ctx.drawImage(im,...p.crop,0,0,p.crop[2],p.crop[3]);else ctx.drawImage(im,0,0);ctx.restore();}ctx.restore();}
 this.abilities(t);if(editor&&this.showGrid)this.grid(ctx);}
 ctx.restore();
 if(s.mode==='npc'){let p=this.phase(t);if(p.line&&p.speakerSlot==='top'){
  ctx.save();
  ctx.font='bold 20px sans-serif';
  ctx.textAlign='center';
  ctx.textBaseline='middle';
  const lines=[];
  let line='';
  for(const word of p.line.text.trim().split(/\s+/)){
   const next=line?line+' '+word:word;
   if(line&&ctx.measureText(next).width>480){lines.push(line);line=word;}
   else line=next;
  }
  if(line)lines.push(line);
  if(lines.length){
   const width=Math.min(516,Math.max(...lines.map(text=>ctx.measureText(text).width))+36);
   const height=lines.length*26+20;
   ctx.fillStyle='rgba(0,0,0,.65)';
   ctx.strokeStyle='rgba(0,0,0,.4)';
   ctx.lineWidth=2;
   ctx.fillRect(400-width/2,190,width,height);
   ctx.strokeRect(400-width/2,190,width,height);
   ctx.fillStyle='#fff';
   lines.forEach((text,index)=>ctx.fillText(text,400,213+index*26,width-36));
  }
  ctx.restore();
 }else if(p.line){const b={...s.npc.bubble};
 const right=p.speakerSlot==='partner'||(p.speakerSlot==='primary'&&s.npc.x>cam.x);
 if(right){
  b.x=800-b.x-b.w;
  ctx.save();ctx.translate(b.x+b.w,b.y);ctx.scale(-1,1);
  ctx.drawImage(this.images['bubble.png'],0,0,b.w,b.h);
  ctx.restore();
 }else ctx.drawImage(this.images['bubble.png'],b.x,b.y,b.w,b.h);
 const text=p.line.text;let full=text,size=Math.max(12,Math.min(22,Math.sqrt(b.w*b.h*.24/Math.max(1,full.length))));let lines=[],line='';const measure=v=>[...v].reduce((n,ch)=>{let i=this.font.chars.indexOf(ch);return n+(ch===' '?5:i>=0?this.font.widths[i]||10:12)*size/23;},0);for(let word of text.split(/\s+/)){let next=line?line+' '+word:word;if(measure(next)>b.w*.84&&line){lines.push(line);line=word;}else line=next;}if(line)lines.push(line);let top=b.y+b.h*.40-lines.length*size*.6;ctx.save();ctx.beginPath();ctx.rect(b.x+10,b.y+10,b.w-20,b.h*.72);ctx.clip();for(let [i,line]of lines.entries())this.drawText(line,b.x+(b.w-measure(line))/2,top+i*size*1.2,b.w*.9,size);ctx.restore();
 }}else this.hud(t,bossDamage);
 if(editor&&this.selected){let box=this.hitboxes.find(b=>b.type===this.selected);if(box){let c=this.camera(t);ctx.strokeStyle='#ffe284';ctx.lineWidth=2;ctx.setLineDash([6,4]);ctx.strokeRect((box.x-c.x)*c.zoom+400,(box.y-c.y)*c.zoom+300,box.w*c.zoom,box.h*c.zoom);ctx.setLineDash([]);}}
 }
 hud(t,bossDamage=0){let x=this.ctx,ids=this.state.mode==='plant'?[Object.entries(PLANTS).find(([id,p])=>p.actor===this.state.plant.actor)?.[0]||this.state.plant.actor]:this.state.seedbank||[...new Set(this.state.plants.map(p=>p.type))].slice(0,6),bank=this.images['SeedBank.png'],sun=this.images['SunBank.png'],packet=this.images['SeedPacket_Larger.png'];if(bank)x.drawImage(bank,5,0,Math.max(350,ids.length*51+85),78);if(sun)x.drawImage(sun,8,0,67,78);this.drawText('999',29,55,50,18);for(let[i,id]of ids.entries()){let xx=77+i*51;if(packet)x.drawImage(packet,xx,7,46,64);let def=PLANTS[id]||{actor:id,cost:0},a=this.actors.get(def.actor);if(a){this.hudThumbs??=new Map();let c=this.hudThumbs.get(id);if(!c){let old=this.ctx;c=canvas(50,50);this.ctx=c.getContext('2d');this.drawActor(def.actor,(a.clips.find(c=>c.name==='full_idle')||a.clips.find(c=>c.name==='idle'))?.name||a.clips[0].name,0,25,46,34);this.ctx=old;this.hudThumbs.set(id,c);}x.drawImage(c,xx+2,12,43,45);}this.drawText(String(def.cost||0),xx+12,56,40,12);}let meter=this.images['FlagMeter.png'],progress=this.images['FlagMeterLevelProgress.png'];if(meter){let w=160,sourceHeight=meter.height/2,h=w*sourceHeight/meter.width;x.drawImage(meter,0,0,meter.width,sourceHeight,625,560,w,h);if(progress){x.save();x.beginPath();x.rect(625,560,160*(this.state.mode==='boss'?Math.max(0,1-bossDamage/100):t/this.duration()),h);x.clip();x.drawImage(meter,0,sourceHeight,meter.width,sourceHeight,625,560,w,h);x.restore();}}}
 async retexture(skin){let original=this.actors.get('dave');if(!original)return;let ref=await imageFrom(skin.url),sample=canvas(48,48),sc=sample.getContext('2d',{willReadFrequently:true});sc.drawImage(ref,0,0,48,48);let pixels=sc.getImageData(0,0,48,48).data,list=[];for(let i=0;i<pixels.length;i+=4)if(pixels[i+3]>100)list.push([pixels[i],pixels[i+1],pixels[i+2]]);list.sort((a,b)=>a.reduce((x,y)=>x+y)-b.reduce((x,y)=>x+y));if(!list.length)return;let colors=[list[Math.floor(list.length*.16)],list[Math.floor(list.length*.50)],list[Math.floor(list.length*.84)]];let images={...original.images};for(let[key,im]of Object.entries(images)){let target=skin.target||'all';if(target!=='all'&&!key.toLowerCase().includes(target))continue;let c=canvas(im.width,im.height),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);let d=x.getImageData(0,0,c.width,c.height);for(let i=0;i<d.data.length;i+=4){if(!d.data[i+3])continue;let v=(d.data[i]*.21+d.data[i+1]*.72+d.data[i+2]*.07)/255;if(v<.10)continue;let k=Math.min(1,v*1.1),lo=k<.5?0:1,blend=(k-lo*.5)*2;for(let j=0;j<3;j++)d.data[i+j]=colors[lo][j]*(1-blend)+colors[lo+1][j]*blend;}x.putImageData(d,0,0);images[key]=c;}this.tintActor={...original,images};}
 async applyPartSwaps(){let a=this.actors.get('dave');if(!a)return;if(!this.tintActor)this.tintActor={...a,images:{...a.images}};for(let[key,url]of Object.entries(this.state.npc.partSwaps||{})){let im=await imageFrom(url),old=a.images[key];if(!old)continue;let c=canvas(old.width,old.height),x=c.getContext('2d');x.drawImage(im,0,0,c.width,c.height);this.tintActor.images[key]=c;}}
 audio(){if(!this.ac){this.ac=new AudioContext();this.dest=this.ac.createMediaStreamDestination();}return this.ac;}
 async audioBuffer(id){if(this.audioBuffers.has(id))return this.audioBuffers.get(id);let src=this.state.audioRecords[id]?.url||this.manifest.sounds[id]&&'assets/'+this.manifest.sounds[id];if(!src)return null;let buffer=await(await fetch(src)).arrayBuffer(),decoded=await this.audio().decodeAudioData(buffer);this.audioBuffers.set(id,decoded);return decoded;}
 stopAudio(){for(let n of this.nodes){try{n.stop();}catch{}}this.nodes=[];}
 voiceChoice(pool,index){if(!pool.length)return null;let mode=this.state.audio.voiceMode;if(mode==='order')return pool[index%pool.length];let v=Math.abs(Math.sin((index+1)*91.71+this.state.seed)*43758.5);if(mode==='random')return pool[Math.floor(v)%pool.length];let order=pool.map((id,i)=>({id,key:Math.sin(i*61.3+this.state.seed)})).sort((a,b)=>a.key-b.key);return order[index%pool.length].id;}
 async startAudio(from=0){this.stopAudio();let ac=this.audio();await ac.resume();let s=this.state,events=[],ids=new Set([...s.audio.normal,...s.audio.special,...s.audio.custom.map(e=>e.id),...(s.audio.music?[s.audio.music.id]:[]),...(s.mode!=='npc'?this.shots().flatMap(v=>[v.sound,v.shot==='melon'?'melonimpact':'splat']):[])]);await Promise.all([...ids].map(id=>this.audioBuffer(id)));let base=ac.currentTime+.02;
 const add=(id,t,volume=1,duration)=>{if(id&&t>=from-.01&&t<this.duration())events.push({id,t,volume,duration});};
 if(s.audio.enabled){if(s.mode==='npc'){
  for(const phase of this.sequence()){
   const offset=Math.max(0,from-phase.start);
   if(phase.voiceDuration>offset){
    events.push({id:phase.voice,t:phase.start+offset,volume:s.audio.voiceVolume,duration:phase.voiceDuration-offset,offset});
   }
  }
 }else for(let v of this.shots()){add(v.sound,v.t,.45*s.audio.sfxVolume);const impactTime=s.mode==='boss'?this.bossImpact(v)?.time:v.t+v.duration;if(impactTime!==undefined&&v.shot!=='fume')add(v.shot==='melon'?'melonimpact':'splat',impactTime,.28*s.audio.sfxVolume);}}
 for(let e of s.audio.custom){let times=e.trigger==='time'?[e.time||0]:s.mode==='npc'?this.sequence().filter(p=>e.trigger===p.type).map(p=>p.start):e.trigger==='hit'?this.shots().map(v=>s.mode==='boss'?this.bossImpact(v)?.time:v.t+v.duration).filter(t=>t!==undefined):e.trigger==='fire'?this.shots().map(v=>v.t):e.trigger==='start'?[0]:[];for(let t of times)add(e.id,t+(e.delay||0),e.volume??.7);}
 for(let e of events){let b=await this.audioBuffer(e.id);if(!b)continue;let source=ac.createBufferSource(),gain=ac.createGain();source.buffer=b;gain.gain.value=e.volume;source.connect(gain);gain.connect(ac.destination);gain.connect(this.dest);source.start(Math.max(ac.currentTime,base+e.t-from),e.offset||0,Math.max(.01,Math.min(b.duration,e.duration??b.duration)));this.nodes.push(source);}
 if(s.audio.music){let b=await this.audioBuffer(s.audio.music.id);if(b){let source=ac.createBufferSource(),gain=ac.createGain();source.buffer=b;source.loop=s.audio.musicLoop;gain.gain.value=s.audio.musicVolume;source.connect(gain);gain.connect(ac.destination);gain.connect(this.dest);let offset=s.audio.musicOffset+from;if(source.loop)offset%=b.duration;if(offset<b.duration){source.start(base,offset);this.nodes.push(source);}}}}

 mockup(t,editor){let s=this.state,ctx=this.ctx,plant=s.plant||{actor:'single',ability:'shooter',zombies:3,height:88},q=gridPoint(s.grid,((plant.col??2)+.5)/s.grid.cols,((plant.row??2)+.5)/s.grid.rows),a=this.actors.get(plant.actor),idle=(a?.clips.find(c=>c.name==='full_idle')||a?.clips.find(c=>c.name==='idle')||a?.clips[0])?.name,attack=a?.clips.find(c=>/^(shooting|attack|shoot)$/.test(c.name)),shots=this.shots(),windup=.30,shot=shots.find(v=>t>=v.t-windup&&t<v.t),clip=shot&&attack?attack.name:idle,local=shot&&attack?(t-shot.t+windup)/windup*(attack.end-attack.start)/a.fps:t;
 if(['roof','nightroof'].includes(s.lawn))this.drawActor('pot','idle',t,q.x+14,q.y+22,46);if(['pool','fog'].includes(s.lawn)&&plant.actor!=='sea')this.drawActor('lily','idle',t,q.x,q.y+48,68);this.drawActor(plant.actor,clip,Math.max(0,local),q.x,q.y+(['roof','nightroof'].includes(s.lawn)?4:(plant.height||88)*.475),(plant.height||88)*.95,false,{anchorClip:idle,once:!!shot});
 const opponent=plant.opponent||'zombie', zombieId=['cone','bucket'].includes(opponent)?'zombie':opponent, armor=zombieId==='zombie'?(opponent==='zombie'?'basic':opponent):undefined;
 let z=this.actors.get(zombieId)||this.actors.get('zombie'),walk=z.clips.find(c=>c.name==='walk')?.name||z.clips[0].name,eat=z.clips.find(c=>c.name==='eat')?.name||walk,death=z.clips.find(c=>/death/.test(c.name))?.name||walk,n=Math.max(1,Math.min(10,plant.zombies||1));for(let i=0;i<n;i++){let spawn=i*.35,age=t-spawn;if(age<0)continue;let x=Math.max(q.x+58,gridPoint(s.grid,7.5/s.grid.cols,((plant.row??2)+.5)/s.grid.rows).x+i%3*24-age*38),yy=q.y+66,hits=plant.ability==='producer'?0:shots.filter(v=>v.t+v.duration<t).length,dead=hits>=(i+1)*3,deathTime=shots[(i+1)*3-1]?.t+(plant.ability==='lobber'?.9:.62);if(dead&&t-deathTime>1)continue;let isEat=x<=q.x+59;this.drawActor(z.id,dead?death:isEat?eat:walk,dead?t-deathTime:age,x,yy,152,false,{zombie:armor,once:dead,anchorClip:walk});if(!dead&&hits&&shots.some(v=>t>=v.t+v.duration&&t<v.t+v.duration+.07)&&i===Math.floor((hits-1)/3)){ctx.save();ctx.globalAlpha=.12;ctx.filter='brightness(0) invert(1)';this.drawActor(z.id,walk,age,x,yy,152,false,{zombie:armor,anchorClip:walk});ctx.restore();}}
 if(plant.ability==='producer'){for(let born=1;born<10;born+=3){let age=t-born;if(age<0||age>2.6)continue;this.drawActor('sun',this.actors.get('sun').clips[0].name,age,q.x+35+Math.sin(age)*18,q.y-35+Math.min(75,age*45),110);}}else for(let v of shots){let dt=t-v.t;if(dt<0||dt>v.duration)continue;let k=dt/v.duration,target=gridPoint(s.grid,7.5/s.grid.cols,((plant.row??2)+.5)/s.grid.rows).x-(v.t+v.duration)*38,targetX=Math.max(q.x+65,target),x=q.x+25+(targetX-q.x-25)*k,y=q.y-25-(plant.ability==='lobber'?Math.sin(k*Math.PI)*140:0),custom=s.projectiles?.[plant.actor],im=custom?.url?this.images['custom-projectile-'+plant.actor]:v.shot==='pea'?this.images['ProjectilePea.png']:this.images['projectile-cabbage'];if(im){let h=v.shot==='pea'?18:26;ctx.drawImage(im,x-h*im.width/im.height/2,y-h/2,h*im.width/im.height,h);}}
 if(editor&&this.showGrid)this.grid(ctx);
 }


 mowerFor(row){return ['roof','nightroof'].includes(this.state.lawn)?'roofcleaner':['pool','fog'].includes(this.state.lawn)&&[2,3].includes(row)?'poolcleaner':'mower';}
 drawMowers(t){for(let row=0;row<this.state.grid.rows;row++){let id=this.mowerFor(row),a=this.actors.get(id);if(!a)continue;let q=gridPoint(this.state.grid,-.035,(row+.5)/this.state.grid.rows);this.drawActor(id,a.clips.find(c=>/idle/.test(c.name))?.name||a.clips[0].name,t,q.x,q.y+25,id==='poolcleaner'?58:48);}}

 ease(k,name){k=Math.max(0,Math.min(1,k));if(name==='linear')return k;if(name==='in')return k*k*k;if(name==='out')return 1-(1-k)**3;if(name==='back'){let c=1.70158;return 1+(c+1)*(k-1)**3+c*(k-1)**2;}return k*k*(3-2*k);}
 bossAt(t){let b=this.state.boss,points=[{time:0,x:b.x,y:b.y},...(b.path||[])].sort((a,b)=>a.time-b.time);let a=points[0];for(let q of points.slice(1)){if(t<=q.time){let k=this.ease((t-a.time)/Math.max(.001,q.time-a.time),q.ease);return{...b,x:a.x+(q.x-a.x)*k,y:a.y+(q.y-a.y)*k};}a=q;}return{...b,x:a.x,y:a.y};}
 abilities(t){let s=this.state,c=this.ctx;for(let e of s.boss.abilities||[]){let age=t-e.time;if(age<0)continue;let origin=this.bossAt(e.time);if(e.type==='spawn'){let actor=this.actors.get(e.actor||'zombie');if(!actor)continue;let row=Math.max(0,Math.min(s.grid.rows-1,e.row||0)),q=gridPoint(s.grid,.97,(row+.5)/s.grid.rows);let x=q.x-age*(e.speed??55),y=q.y+26;this.drawActor(actor.id,actor.clips.find(k=>/walk/.test(k.name))?.name||actor.clips[0].name,age,x,y,e.height||112,false,{zombie:actor.id==='zombie'?(e.armor||'basic'):undefined,anchorClip:actor.clips.find(k=>/walk/.test(k.name))?.name});continue;}let duration=e.duration||6;if(age>duration)continue;let k=this.ease(age/duration,e.ease||'linear'),x=origin.x+(e.x-origin.x)*k,y=origin.y-140+(e.y-origin.y+140)*k-(e.path==='lobbed'?Math.sin(k*Math.PI)*160:0),id=e.actor||((e.type==='ice')?'iceball':'fireball'),a=this.actors.get(id);if(a)this.drawActor(id,a.clips[0].name,age,x,y,e.height||220);}}
}
