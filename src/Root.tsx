import React from 'react';
import {Composition, AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig} from 'remotion';
const Test: React.FC = () => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const cards = Array.from({length: 12}, (_, i) => i);
  return (<AbsoluteFill style={{backgroundColor:'#0b1020',fontFamily:'sans-serif'}}>
    <div style={{color:'#f4f6ff',fontSize:54,fontWeight:700,margin:'48px 64px'}}>Render test</div>
    <div style={{display:'flex',flexWrap:'wrap',gap:24,margin:'0 64px'}}>
      {cards.map(i => { const s = spring({frame: f - i * 20, fps, config:{damping:14}});
        const y = interpolate(s,[0,1],[80,0]);
        return (<div key={i} style={{width:240,height:150,borderRadius:20,backgroundColor:'#161d33',color:'#22d3a5',fontSize:44,display:'flex',alignItems:'center',justifyContent:'center',transform:`translateY(${y}px)`,opacity:s}}>{i+1}</div>); })}
    </div></AbsoluteFill>);
};
export const Root: React.FC = () => (
  <Composition id="Test" component={Test} durationInFrames={1440} fps={24} width={1280} height={720} />
);
