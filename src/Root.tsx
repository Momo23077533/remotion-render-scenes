import React from 'react';
import {Composition} from 'remotion';
import {SceneView, SceneProps, Timeline} from './Scene';
export const Root: React.FC = () => (<>
  <Composition id="Scene" component={SceneView} durationInFrames={240} fps={24} width={1280} height={720}
    defaultProps={{layout:'grid',title:'Test',items:['A','B'],frames:240} as SceneProps}
    calculateMetadata={({props}) => ({durationInFrames: (props as SceneProps).frames})} />
  <Composition id="Timeline" component={Timeline} durationInFrames={240} fps={24} width={1280} height={720}
    defaultProps={{scenes:[{layout:'grid',title:'Test',items:['A','B'],frames:240}] as SceneProps[]}}
    calculateMetadata={({props}) => ({durationInFrames: (props as {scenes:SceneProps[]}).scenes.reduce((a,s)=>a+s.frames,0)})} />
</>);
