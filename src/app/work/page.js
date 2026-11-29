import React from 'react';
import {projects} from '../../components/portfolio/data';
import {Tile} from '../../components/portfolio/tiles';

export const metadata = {title:'Work - Mostafa Elsayed'};

export default function Work(){
  return <div className="pm-view">
    <section className="pm-detailhero pm-enter" style={{borderRadius:13,marginBottom:14}}>
      <h2>Selected work</h2>
      <p>Projects from my portfolio. Projects marked independent are personal builds, not client work.</p>
    </section>
    <div className="pm-bento">
      {projects.map((p,i)=><Tile key={p.name} p={p} i={i} delay={80+i*70}/>)}
    </div>
  </div>;
}
