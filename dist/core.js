import {MOVEMENTS} from './movements.js';
export const DEFAULTS={level:'easy',mode:'dice',dice:1,min:1,max:20,type:'all',standing:false};
export function sanitizeSaved(raw){
 const v=raw&&typeof raw==='object'?raw:{};const s=v.settings||{};
 return {settings:{level:['easy','hard'].includes(s.level)?s.level:DEFAULTS.level,mode:['dice','number'].includes(s.mode)?s.mode:DEFAULTS.mode,dice:[1,2,3].includes(s.dice)?s.dice:1,min:Number.isInteger(s.min)&&s.min>=1&&s.min<=20?s.min:1,max:Number.isInteger(s.max)&&s.max>=1&&s.max<=20?s.max:20,type:['all','move','yoga'].includes(s.type)?s.type:'all',standing:s.standing===true},excluded:Array.isArray(v.excluded)?[...new Set(v.excluded.filter(id=>MOVEMENTS.some(m=>m.id===id)))]:[]};
}
export function validateRange(min,max){return Number.isInteger(min)&&Number.isInteger(max)&&min>=1&&max<=20&&min<=max;}
export class Countdown{
 constructor(seconds,now=()=>performance.now()){this.duration=seconds*1000;this.remaining=this.duration;this.now=now;this.running=false;this.deadline=0;}
 start(){if(this.remaining<=0)return;this.deadline=this.now()+this.remaining;this.running=true;}
 tick(){if(this.running){this.remaining=Math.max(0,this.deadline-this.now());if(this.remaining===0)this.running=false;}return Math.ceil(this.remaining/1000);}
 pause(){this.tick();this.running=false;}
 reset(){this.running=false;this.remaining=this.duration;}
}
