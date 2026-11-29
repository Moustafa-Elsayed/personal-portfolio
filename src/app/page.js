import React from 'react';
import Link from 'next/link';
import {projects} from '../components/portfolio/data';
import {Tile} from '../components/portfolio/tiles';

export default function Home(){
  return <div className="pm-view">
    <section className="pm-hero pm-enter">
      <div className="pm-eyebrow">PERSONAL WORKSPACE / MOSTAFA ELSAYED</div>
      <h2>Interfaces.<br/>Systems.<br/><em>Real products.</em></h2>
      <div className="pm-asterisk" aria-hidden="true">✳</div>
      <p>I&rsquo;m Mostafa. I build ERP, B2B and e-commerce interfaces with React, Next.js and TypeScript.</p>
    </section>
    <div className="pm-bento">
      {[0,1].map(i=><Tile key={i} p={projects[i]} i={i} delay={100+i*90}/>)}
      <article className="pm-tile pm-stacktile pm-enter" style={{animationDelay:'280ms'}}>
        <small>MY TOOLKIT</small>
        <h3>React.<br/>Next.js.<br/>TypeScript.</h3>
      </article>
      <Link href="/experience" className="pm-tile pm-abouttile pm-enter pm-project" style={{animationDelay:'360ms'}}>
        <h3>Frontend.<br/>From the inside out.</h3>
        <p>Six years building web products with distributed teams. See the experience.</p>
      </Link>
    </div>
    <Link className="pm-next pm-more" href="/work"><span>All projects ({projects.length})</span><span>↗</span></Link>
  </div>;
}
