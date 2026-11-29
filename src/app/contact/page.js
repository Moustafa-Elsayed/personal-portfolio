import React from 'react';

export const metadata = {title:'Contact - Mostafa Elsayed'};

export default function Contact(){
  return <div className="pm-view">
    <section className="pm-detailhero pm-enter" style={{borderRadius:13,marginBottom:14}}>
      <h2>Let&rsquo;s talk</h2>
      <p>Open to frontend work. Based in Alexandria, Egypt, working with remote teams.</p>
    </section>
    <div className="pm-detailmeta">
      <article className="pm-tile pm-metatile pm-enter">
        <small>EMAIL</small>
        <p><a className="pm-contact" href="mailto:moelsayed6768@gmail.com">moelsayed6768@gmail.com</a></p>
      </article>
      <article className="pm-tile pm-metatile pm-enter" style={{animationDelay:'80ms'}}>
        <small>PHONE</small>
        <p><a className="pm-contact" href="tel:+201555638334">+20 155 563 8334</a></p>
      </article>
      <article className="pm-tile pm-metatile pm-enter" style={{animationDelay:'120ms'}}>
        <small>ELSEWHERE</small>
        <p><a className="pm-contact" href="https://www.linkedin.com/in/mostafa-elsayed6768">LinkedIn</a><br/><a className="pm-contact" href="https://github.com/Moustafa-Elsayed">GitHub</a></p>
      </article>
    </div>
  </div>;
}
