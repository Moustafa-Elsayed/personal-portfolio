const CV = 'https://drive.google.com/file/d/1ofIoTtryWL34VdkhgAA4MIanGCtyxTt4/view?usp=sharing';
const LI = 'https://www.linkedin.com/in/mostafa-elsayed6768';
const GH = 'https://github.com/Moustafa-Elsayed';

const jobs = [
  {role:'Frontend Developer', org:'SannTech', when:'Jan 2026 - Present', where:'Remote, UAE', pts:['ERP features in React, Next.js and TypeScript.','Reusable components and business workflows for finance and operations modules.','UI optimization and testing for UX, performance and reliability.']},
  {role:'Frontend Developer', org:'Wazin', when:'Jan 2024 - Jan 2026', where:'Remote, Saudi Arabia', pts:['Maintained and optimized React UI components for a B2B dashboard.','UX enhancements and frontend testing in an agile team.']},
  {role:'Frontend Developer', org:'THE THING', when:'Jun 2023 - Dec 2023', where:'Remote, Egypt', pts:['Reduced load times by 40% through performance optimization.','Restructured frontend architecture in React; integrated REST APIs.','Multilingual support with i18next.']},
  {role:'Frontend Developer', org:'Sydara', when:'May 2021 - Mar 2023', where:'Remote, Sweden', pts:['Integrated Stripe payments, increasing checkout conversion by 15%.','Reusable React components for a global e-commerce platform.']},
  {role:'Frontend Intern', org:'Global B2B', when:'Jan 2021 - Apr 2021', where:'Remote', pts:['Multi-route React/Redux applications; remote collaboration with Git and GitHub.']},
];

const works = [
  {name:'Admin Dashboard', kind:'Web application', stack:'React · MUI · Nivo · FullCalendar · Leaflet',
   img:'/shots/admin.jpg',
   summary:'An interactive, responsive admin panel with charts, a calendar and maps.',
   points:['Data visualized with Nivo bar, line, pie and geo charts.','Calendar and map features with FullCalendar, react-big-calendar and react-leaflet.','Forms with react-hook-form; styling with styled-components and Emotion.']},
  {name:'Online Course Platform', kind:'Web application', stack:'Next.js · MUI · Redux Toolkit · Stripe · Cloudinary · i18next',
   img:'/shots/course-hero.jpg',
   summary:'A responsive, multilingual course platform with payments and media uploads.',
   points:['Next.js and MUI interface with i18next translations and framer-motion transitions.','State managed with Redux Toolkit and redux-persist.','Stripe payments and Cloudinary media uploads.']},
  {name:'Tam Plus', kind:'Government-services portal', stack:'Built as part of a company team',
   img:'/shots/tamplus-hero.jpg',
   summary:'An Arabic portal that gives citizens access to government services online, anytime and anywhere.',
   points:['Service catalog, search and ratings.','Bilingual Arabic / English interface.'],
   note:'Built at a company, as part of its team.'},
  {name:'Tammid', kind:'Business-services website', stack:'Built as part of a company team',
   img:'/shots/tammid-about.jpg',
   summary:'An Arabic website for a finishing and business-services company: services, portfolio and quote requests.',
   points:['Service and project showcase.','Client-facing quote request flow.'],
   note:'Built at a company, as part of its team.'},
  {name:'عدسة Camera Rental', kind:'Booking site', stack:'HTML · CSS · JavaScript',
   img:'/shots/camera-catalog.png',
   summary:'A booking page for camera and photography equipment: pick dates, see what is free, build a request.',
   points:['Availability checked against the chosen date range.','Cart with live totals by number of days.','Request saved on the device.'],
   note:'Independent personal project.'},
  {name:'صيدلية رواق', kind:'Mobile app', stack:'React Native · Expo · TypeScript',
   dual:['/shots/pharmacy-shop.png','/shots/pharmacy-basket.png'],
   summary:'A customer app for a pharmacy: catalog of medicines, supplies and personal care, with a basket that persists on the device.',
   points:['Search and category filters across the catalog.','Basket with quantity controls, totals and persistence.','Order text prepared for the customer to send from their own WhatsApp.'],
   note:'Independent personal project.'},
  {name:'MoviesTime-App', kind:'Movie discovery app', stack:'Web app',
   img:'/shots/movies-categories.jpg',
   summary:'A dark-themed movie app: browse categories like Action, Comedy and Drama, with a featured movie hero.',
   points:['Browse movies by category.','Featured movie page with play action.'],
   note:'Independent personal project.'},
  {name:'مدى Fit-out', kind:'Company website', stack:'Responsive site · Arabic and English · quote request flow',
   placeholder:'مدى',
   summary:'A website for a fit-out and finishing company: services, a portfolio gallery and a step-by-step quote request.',
   points:['Arabic and English interface.','Three-step quote request; the request is saved in the browser.'],
   note:'Independent personal project. Screenshot to be added.'},
  {name:'Kasper Website', kind:'Website', stack:'React · MUI · Redux Toolkit · Jest',
   placeholder:'K',
   summary:'A modern, responsive website with tested components.',
   points:['React and MUI with Redux Toolkit, react-router-dom, Swiper and Axios.','Code quality covered with Jest and React Testing Library.'],
   note:'Screenshot to be added.'},
];

const tools = ['React','Next.js','TypeScript','JavaScript (ES6+)','Redux Toolkit','Tailwind CSS','Material UI','Styled Components','Framer Motion','REST APIs','Stripe','Jest','i18next','Git & GitHub','Figma'];

export default function Home(){
  return <>
    <header className="hd">
      <div className="hd-in">
        <a className="logo" href="#top">mostafa<b>.</b></a>
        <nav className="nav">
          <a href="#top">Home</a>
          <a href="#about">About me</a>
          <a href="#experience">Experience</a>
          <a href="#work">My Work</a>
          <a href="#contact">Contact me</a>
        </nav>
        <a className="btn btn-line btn-sm" href="#contact">Contact <span aria-hidden>↗</span></a>
      </div>
    </header>

    <main id="top">
      <section className="hero">
        <div className="avatar">ME</div>
        <p className="hello">Hi! I&rsquo;m Mostafa Elsayed 👋</p>
        <h1>frontend web developer<br/>based in Alexandria.</h1>
        <p className="sub">Six years building production React, Next.js and TypeScript interfaces for ERP, B2B and e-commerce products, with remote teams in the UAE, Saudi Arabia, Sweden and Egypt.</p>
        <div className="cta">
          <a className="btn btn-grad" href="#contact">contact me <span aria-hidden>→</span></a>
          <a className="btn btn-line" href={CV} target="_blank" rel="noreferrer">my resume <span aria-hidden>⤓</span></a>
        </div>
      </section>

      <section id="about">
        <div className="wrap">
          <p className="kicker">Introduction</p>
          <h2>About me</h2>
          <div className="about-grid">
            <div className="about-photo"><span>M</span></div>
            <div className="about">
              <h3>Frontend developer who ships real products</h3>
              <p>I build fast, accessible interfaces with React, Next.js and TypeScript. Most of my work is ERP, B2B and e-commerce frontends for distributed teams, from finance modules to checkout flows.</p>
              <p>Performance and clean architecture are how I work: measurable load-time wins, reusable component systems and tested code.</p>
              <div className="cards3">
                <div className="card3"><h4>Languages</h4><p>JavaScript, TypeScript, React, Next.js, HTML, CSS</p></div>
                <div className="card3"><h4>Experience</h4><p>6 years, remote teams in UAE, KSA, Sweden, Egypt</p></div>
                <div className="card3"><h4>Projects</h4><p>ERP, B2B dashboards, e-commerce, mobile</p></div>
              </div>
              <div className="tools">{tools.map(t=><span key={t} className="chip">{t}</span>)}</div>
            </div>
          </div>
        </div>
      </section>

      <section id="experience">
        <div className="wrap">
          <p className="kicker">Where I worked</p>
          <h2>Experience</h2>
          <p className="lede">Production frontend work for international teams.</p>
          <div className="xp">
            {jobs.map(j=>
              <article key={j.org} className="xp-card">
                <div className="xp-top"><h3>{j.role}</h3><span className="when">{j.when} · {j.where}</span></div>
                <p className="xp-org">{j.org}</p>
                <ul>{j.pts.map(p=><li key={p}>{p}</li>)}</ul>
              </article>)}
          </div>
        </div>
      </section>

      <section id="work">
        <div className="wrap">
          <p className="kicker">My portfolio</p>
          <h2>My latest work</h2>
          <p className="lede">Selected projects with real screenshots: what each one is, what it does and what it is built with.</p>
          <div className="work-grid">
            {works.map(w=>
              <article key={w.name} className="work-card">
                <div className={'work-shot' + (w.dual ? ' dual' : '')}>
                  {w.dual
                    ? w.dual.map(s=><img key={s} src={s} alt={w.name}/>)
                    : w.img
                      ? <img src={w.img} alt={w.name}/>
                      : <div className="placeholder"><b>{w.placeholder}</b><span>Screenshot coming</span></div>}
                  <div className="work-tag">
                    <div><b>{w.name}</b><small>{w.kind}</small></div>
                    <span className="arr" aria-hidden>↗</span>
                  </div>
                </div>
                <div className="work-info">
                  <p className="stack">{w.stack}</p>
                  <p>{w.summary}</p>
                  <ul>{w.points.map(p=><li key={p}>{p}</li>)}</ul>
                  {w.note && <span className="note">{w.note}</span>}
                </div>
              </article>)}
          </div>
        </div>
      </section>

      <section id="contact">
        <div className="wrap">
          <p className="kicker">Get in touch</p>
          <h2>Contact me</h2>
          <p className="lede">Open to frontend work. Based in Alexandria, Egypt, working with remote teams.</p>
          <div className="contact-grid">
            <div className="contact-card"><small>EMAIL</small><a href="mailto:moelsayed6768@gmail.com">moelsayed6768@gmail.com</a></div>
            <div className="contact-card"><small>PHONE</small><a href="tel:+201555638334">+20 155 563 8334</a></div>
            <div className="contact-card"><small>LINKEDIN</small><a href={LI} target="_blank" rel="noreferrer">mostafa-elsayed6768</a></div>
            <div className="contact-card"><small>GITHUB</small><a href={GH} target="_blank" rel="noreferrer">Moustafa-Elsayed</a></div>
            <div className="contact-card"><small>RESUME</small><a href={CV} target="_blank" rel="noreferrer">View my CV</a></div>
          </div>
        </div>
      </section>
    </main>

    <footer>
      <div className="wrap">
        <div className="flogo">mostafa<b>.</b></div>
        <p>Frontend Developer · Alexandria, Egypt</p>
        <div className="flinks">
          <a href={GH} target="_blank" rel="noreferrer">GitHub</a>
          <a href={LI} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="mailto:moelsayed6768@gmail.com">Email</a>
        </div>
      </div>
    </footer>
  </>;
}
