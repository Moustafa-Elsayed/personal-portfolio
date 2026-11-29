'use client';
import React,{useState} from 'react';
import {NavLink} from './navlink';

export function Shell({children}){
  const [motion,setMotion]=useState(true);
  return <div className={'pm-demo pm-live'+(!motion?' pm-still':'')}>
    <div className="pm-workspace">
      <aside className="pm-identity">
        <div className="pm-mark">ME</div>
        <div>
          <h3>Mostafa<br/> Elsayed.</h3>
          <p>Frontend Developer<br/>React / Next.js / TypeScript</p>
        </div>
        <nav className="pm-idnav" aria-label="Workspace navigation">
          <NavLink to="/" end>Overview <span>↗</span></NavLink>
          <NavLink to="/work">Work <span>↗</span></NavLink>
          <NavLink to="/experience">Experience <span>↗</span></NavLink>
          <NavLink to="/contact">Contact <span>↗</span></NavLink>
        </nav>
        <div className="pm-idbottom">
          Frontend Developer<br/>Alexandria, Egypt
          <br/>
          <button className="pm-motionbtn" onClick={()=>setMotion(x=>!x)}>{motion?'Turn motion off':'Turn motion on'}</button>
        </div>
      </aside>
      <main className="pm-canvas">{children}</main>
    </div>
    <nav className="pm-dock" aria-label="Pages">
      <NavLink to="/" end>Overview</NavLink>
      <NavLink to="/work">Work</NavLink>
      <NavLink to="/experience">Experience</NavLink>
      <NavLink to="/contact">Contact</NavLink>
    </nav>
  </div>;
}
