import React from 'react';
import Link from 'next/link';
import {Cover} from './art';

export function Tile({p,i,delay}){
  return <Link href={'/project/'+i} className="pm-tile pm-project pm-enter" style={{animationDelay:`${delay}ms`}}>
    <div className="pm-tilehead">
      <div><small>{p.type.toUpperCase()}</small><h3>{p.name}</h3></div>
      <span className="pm-arrow">↗</span>
    </div>
    <Cover p={p}/>
    <div className="pm-tilefooter">{p.tech}</div>
  </Link>;
}
