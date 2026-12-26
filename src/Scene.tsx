import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
const C={bg:'#0b1020',card:'#161d33',text:'#f4f6ff',muted:'#aab4d4',accent:'#7c5cff',green:'#22d3a5',orange:'#ff9f43',pink:'#ff4d6d',blue:'#4da3ff'};
const AR='"Noto Sans Arabic",sans-serif'; const EN='"DejaVu Sans",sans-serif';
const COLS=[C.accent,C.green,C.orange,C.pink,C.blue,C.green];
const isAr=(t:string)=>/[\u0600-\u06FF]/.test(t);
export type SceneProps={layout:string;title:string;items:string[];frames:number};
const sp=(f:number,fps:number,d=0)=>spring({frame:f-d,fps,config:{damping:15,stiffness:110}});
const Title:React.FC<{text:string}>=({text})=>{const f=useCurrentFrame();const{fps}=useVideoConfig();const p=sp(f,fps);
 return <div dir={isAr(text)?'rtl':'ltr'} style={{fontFamily:isAr(text)?AR:EN,color:C.text,fontSize:68,fontWeight:900,textAlign:'center',opacity:p,transform:`translateY(${interpolate(p,[0,1],[40,0])}px)`}}>{text}</div>;};
const Chip:React.FC<{text:string;i:number;frames:number;n:number;big?:boolean}>=({text,i,frames,n,big})=>{
 const f=useCurrentFrame();const{fps}=useVideoConfig();const gap=Math.floor(frames*0.7/Math.max(1,n));const p=sp(f,fps,25+i*gap);
 return <div dir={isAr(text)?'rtl':'ltr'} style={{background:C.card,border:`3px solid ${COLS[i%6]}`,color:C.text,fontFamily:isAr(text)?AR:EN,fontSize:big?46:40,fontWeight:800,padding:big?'32px 42px':'26px 34px',borderRadius:22,textAlign:'center',opacity:p,transform:`translateY(${interpolate(p,[0,1],[60,0])}px) scale(${0.85+0.15*p})`}}>{text}</div>;};
export const SceneView:React.FC<SceneProps>=({layout,title,items,frames})=>{
 const f=useCurrentFrame();const{fps}=useVideoConfig();
 const prog=interpolate(f,[0,frames],[0,1],{extrapolateRight:'clamp'});
 let body:React.ReactNode=null;
 if(layout==='grid') body=<div style={{display:'grid',gridTemplateColumns:items.length>4?'1fr 1fr 1fr':'1fr 1fr',gap:26,width:'100%'}}>{items.map((v,i)=><Chip key={v} text={v} i={i} frames={frames} n={items.length}/>)}</div>;
 else if(layout==='flow') body=<div style={{display:'flex',gap:20,alignItems:'center',flexWrap:'wrap',justifyContent:'center'}}>{items.map((v,i)=><React.Fragment key={v}>{i>0&&<div style={{fontSize:52,color:C.green}}>→</div>}<Chip text={v} i={i} frames={frames} n={items.length} big={items.length<=4}/></React.Fragment>)}</div>;
 else if(layout==='split'){const l=sp(f,fps,15),r=sp(f,fps,Math.floor(frames*0.42));
  const side=(v:string,p:number,col:string,dir:number)=>(<div style={{flex:1,background:C.card,border:`3px solid ${col}`,borderRadius:28,opacity:p,transform:`translateX(${interpolate(p,[0,1],[dir*90,0])}px)`,display:'flex',alignItems:'center',justifyContent:'center',padding:36}}><div dir={isAr(v)?'rtl':'ltr'} style={{fontFamily:isAr(v)?AR:EN,color:C.text,fontSize:54,fontWeight:900,textAlign:'center',lineHeight:1.4}}>{v}</div></div>);
  body=<div style={{display:'flex',gap:36,flex:1,width:'100%'}}>{side(items[0],l,C.pink,-1)}{side(items[1],r,C.green,1)}</div>;}
 else if(layout==='code') body=<div style={{background:'#0d1428',border:'2px solid rgba(77,163,255,.4)',borderRadius:24,padding:'44px 54px',display:'flex',flexDirection:'column',gap:36,width:'100%'}}>{items.map((v,i)=>{const gap=Math.floor(frames*0.7/items.length);const p=sp(f,fps,25+i*gap);return <div key={v} style={{opacity:p,transform:`translateX(${interpolate(p,[0,1],[-60,0])}px)`,fontFamily:'monospace',color:C.green,fontSize:46,fontWeight:700}}>{v}</div>;})}</div>;
 else if(layout==='bars') body=<div style={{display:'flex',flexDirection:'column',gap:40,width:'100%'}}>{items.map((v,i)=>{const gap=Math.floor(frames*0.66/items.length);const p=sp(f,fps,25+i*gap);const num=parseFloat((v.match(/[0-9.]+/)||['0'])[0]);const w=num>10?Math.min(800,num*42):[760,560,360][i%3];return <div key={v} style={{display:'flex',alignItems:'center',gap:28}}><div dir={isAr(v)?'rtl':'ltr'} style={{fontFamily:isAr(v)?AR:EN,color:C.text,fontSize:40,fontWeight:800,width:340,textAlign:'right'}}>{v}</div><div style={{height:62,width:w*p,background:COLS[i%6],borderRadius:14}}/></div>;})}</div>;
 return <AbsoluteFill style={{backgroundColor:C.bg,padding:'54px 90px 120px',gap:48,alignItems:'center'}}>
  <Title text={title}/>{body}
  <div style={{position:'absolute',bottom:36,left:90,right:90,height:10,background:C.card,borderRadius:5}}><div style={{width:`${prog*100}%`,height:'100%',background:C.accent,borderRadius:5}}/></div>
 </AbsoluteFill>;};
import {Sequence} from 'remotion';
export const Timeline:React.FC<{scenes:SceneProps[]}>=({scenes})=>{
 let from=0; const parts=scenes.map((s,i)=>{const el=<Sequence key={i} from={from} durationInFrames={s.frames}><SceneView {...s}/></Sequence>;from+=s.frames;return el;});
 return <AbsoluteFill style={{backgroundColor:C.bg}}>{parts}</AbsoluteFill>;};
