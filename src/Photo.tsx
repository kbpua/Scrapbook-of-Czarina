import {useState} from 'react';
import type {Memory} from './content/content';
export function Photo({memory}:{memory:Memory}){const [bad,setBad]=useState('');return bad===memory.photo?<div className="fallback" role="img" aria-label={memory.caption}>♡</div>:<img src={'/photos/'+encodeURIComponent(memory.photo)} alt={memory.caption} onError={()=>setBad(memory.photo)}/>}
export function placement(memory:Memory,index:number){const seed=Array.from(memory.id).reduce((n,c)=>(Math.imul(31,n)+c.charCodeAt(0))>>>0,7);const clamp=(v:number,min:number,max:number)=>Math.min(max,Math.max(min,v));return {rotate:clamp(memory.position?.rotate??(3+seed%6)*(index%2?1:-1),-12,12),x:clamp(memory.position?.x??(seed%9+46),42,58)-50,y:clamp(memory.position?.y??(seed%15+43),40,60)-50,scale:clamp(memory.position?.scale??1,.85,1.04)}}

