import React from 'react';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {projects} from '../../../components/portfolio/data';
import {Cover} from '../../../components/portfolio/art';

export function generateStaticParams(){
  return projects.map((_,i)=>({id:String(i)}));
}

export function generateMetadata({params}){
  const p=projects[Number(params.id)];
  return {title:p?p.name+' - Mostafa Elsayed':'Project - Mostafa Elsayed'};
}

export default function Project({params}){
  const index=Number(params.id);
  const p=projects[index];
  if(!p)notFound();
  const next=(index+1)%projects.length;
  return <div className="pm-view">
    <section className="pm-detailhero pm-enter">
      <Link href="/work" className="pm-back">← Back to work</Link>
      <h2>{p.name}</h2>
      <p>{p.summary}</p>
    </section>
    <div className="pm-detailart pm-enter" style={{animationDelay:'100ms'}}><Cover p={p}/></div>
    <div className="pm-detailmeta">
      <article className="pm-tile pm-metatile pm-enter" style={{animationDelay:'180ms'}}>
        <small>PROJECT TYPE</small>
        <p>{p.type}<br/>{p.kind}</p>
      </article>
      <article className="pm-tile pm-metatile pm-enter" style={{animationDelay:'250ms'}}>
        <small>BUILT WITH</small>
        <p>{p.tech}</p>
      </article>
    </div>
    <article className="pm-tile pm-metatile pm-enter pm-wide" style={{animationDelay:'300ms'}}>
      <small>WHAT IT DOES</small>
      <ul className="pm-list">{p.points.map(x=><li key={x}>{x}</li>)}</ul>
      {p.note&&<p className="pm-note">{p.note}</p>}
    </article>
    {p.art==='booking'&&<article className="pm-tile pm-metatile pm-enter pm-wide">
      <small>REQUEST REVIEW</small>
      <p>Review dialog: the request is saved on the device only.</p>
      <div className="pm-shot pm-shot-tall"><img src="/photos/camera-save.png" alt="عدسة request review dialog on mobile" loading="lazy"/></div>
    </article>}
    <div className="pm-detailnote">{p.art==='booking'?'Screenshots are from the built page. Other covers are illustrative, not screenshots.':'Covers are illustrative, not screenshots.'}</div>
    <Link className="pm-next" href={'/project/'+next}><span>Next: {projects[next].name}</span><span>↗</span></Link>
  </div>;
}
