import React from 'react';
import {jobs,skills} from '../../components/portfolio/data';

export const metadata = {title:'Experience - Mostafa Elsayed'};

export default function Experience(){
  return <div className="pm-view">
    <section className="pm-detailhero pm-enter" style={{borderRadius:13,marginBottom:14}}>
      <h2>Experience</h2>
      <p>Frontend Developer with 6 years building production React, Next.js and TypeScript applications for ERP, B2B and e-commerce products, working with distributed teams in the UAE, Saudi Arabia, Sweden and Egypt.</p>
    </section>
    <div className="pm-detailmeta">
      <article className="pm-tile pm-metatile pm-enter">
        <small>LOAD TIMES</small>
        <p><b className="pm-big">40%</b> reduction through performance optimization at THE THING.</p>
      </article>
      <article className="pm-tile pm-metatile pm-enter" style={{animationDelay:'80ms'}}>
        <small>CHECKOUT CONVERSION</small>
        <p><b className="pm-big">+15%</b> after integrating Stripe into a global e-commerce platform at Sydara.</p>
      </article>
    </div>
    {jobs.map((j,i)=><article key={j.org} className="pm-tile pm-metatile pm-job pm-enter" style={{animationDelay:`${120+i*60}ms`}}>
      <div className="pm-jobhead">
        <div><h3>{j.role} · {j.org}</h3><small>{j.where}</small></div>
        <span className="pm-when">{j.when}</span>
      </div>
      <ul className="pm-list">{j.pts.map(x=><li key={x}>{x}</li>)}</ul>
    </article>)}
    <article className="pm-tile pm-metatile pm-job pm-enter">
      <small>SKILLS</small>
      <dl className="pm-skills">{skills.map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    </article>
    <article className="pm-tile pm-metatile pm-job pm-enter">
      <small>EDUCATION</small>
      <p>Bachelor&rsquo;s Degree, Mathematics and Science, Alexandria University.<br/>Remote Frontend Web Development Program (May 2019 - Nov 2019): algorithms, data structures, React, Redux, GitHub collaboration.</p>
    </article>
  </div>;
}
