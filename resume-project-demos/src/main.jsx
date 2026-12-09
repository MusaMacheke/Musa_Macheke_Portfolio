import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import { GH, cases, experiences, skillGroups, softSkills, education, certifications, languages } from './content.js';
function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [theme, setTheme] = React.useState(() => window.localStorage.getItem('musa-portfolio-theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  React.useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('musa-portfolio-theme', theme);
  }, [theme]);

  return <>
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label="Musa Macheke, back to top"><span className="wordmark-mark">M<span>.</span></span><span className="wordmark-copy">MUSA MACHEKE<small>FULL-STACK DEVELOPER</small></span></a>
      <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-controls="site-navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span/><span/></button>
      <nav id="site-navigation" className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
        {[['Story','#summary'],['Experience','#experience'],['Projects','#projects'],['Skills','#skills'],['Education','#education']].map(([name,href])=><a key={name} href={href} onClick={()=>setMenuOpen(false)}>{name}</a>)}
        <a className="nav-contact" href="#contact" onClick={()=>setMenuOpen(false)}>Let’s talk <span>↗</span></a>
        <button className="theme-toggle" type="button" onClick={()=>setTheme(theme==='dark'?'light':'dark')} aria-label={`Switch to ${theme==='dark'?'light':'dark'} theme`} title={`Switch to ${theme==='dark'?'light':'dark'} theme`}><span aria-hidden="true">{theme==='dark'?'☀':'☾'}</span>{theme==='dark'?'Light':'Dark'} theme</button>
      </nav>
    </header>
    <main id="top">
      <section className="hero-section">
        <div className="hero-grain" aria-hidden="true"/><div className="hero-orb orb-one"/><div className="hero-orb orb-two"/>
        <div className="hero-inner wrap">
          <div className="hero-copy">
            <div className="availability"><i/> AVAILABLE NOW <span>· JOHANNESBURG, SOUTH AFRICA</span></div>
            <p className="hero-overline">PRODUCT ENGINEERING / CLOUD / AI PLATFORMS</p>
            <h1>Good software<br/>should <em>earn trust.</em></h1>
            <p className="hero-summary">I’m Musa Macheke, a full-stack developer with 4+ years of professional experience building and supporting production software across frontend, backend, APIs, databases and cloud. I take scoped features from implementation through testing, review and deployment, and I care about the reliability, security and clarity that make software useful after release.</p>
            <div className="hero-cta"><a className="button button-lime" href="#projects">Explore the work <span>↓</span></a><a className="button button-quiet" href="mailto:musamacheke.01@gmail.com">Start a conversation <span>↗</span></a></div>
            <div className="hero-proof"><span>JOHANNESBURG, ZA</span><b>·</b><span>ONSITE · HYBRID · REMOTE</span><b>·</b><a href={GH} target="_blank" rel="noreferrer">OPEN SOURCE ON GITHUB ↗</a></div>
          </div>
          <div className="hero-visual" aria-label="Illustration of connected software services and reliable delivery">
            <div className="visual-topline"><span><i/> SYSTEMS STATUS</span><span>01 / 04</span></div>
            <div className="visual-center"><div className="orbit orbit-large"/><div className="orbit orbit-small"/><div className="visual-core"><span>✳</span><b>BUILD<br/>WITH CARE</b></div><div className="orbit-node node-top">API</div><div className="orbit-node node-right">DB</div><div className="orbit-node node-bottom">CLOUD</div><div className="orbit-node node-left">UI</div></div>
            <div className="visual-caption"><span>RELIABILITY IS A FEATURE</span><span>● ALL SYSTEMS THINKING</span></div>
            <div className="visual-sticker">SHIP<br/><em>WITH</em><br/>INTENTION</div>
          </div>
          <div className="hero-metrics">
            <div><strong>4<span>+</span></strong><small>YEARS BUILDING SOFTWARE</small></div><div><strong>60<span>+</span></strong><small>ERP FEATURES SHIPPED</small></div><div><strong>32<span>%</span></strong><small>LOWER COST PER TOKEN</small></div><div><strong>25<span>h</span></strong><small>WEEKLY OPS TIME SAVED</small></div>
          </div>
        </div>
        <div className="ticker" aria-label="Areas of experience"><div>{['FINANCIAL SERVICES','ERP & COMMERCE','CLOUD PLATFORMS','AI SYSTEMS','RELIABLE DELIVERY','FINANCIAL SERVICES','ERP & COMMERCE','CLOUD PLATFORMS','AI SYSTEMS','RELIABLE DELIVERY'].map((word,i)=><span key={i}>{word}<i>✳</i></span>)}</div></div>
      </section>

      <section id="summary" className="section summary-section wrap">
        <div className="section-index"><span>01 / PROFILE</span><span>A FULLER INTRODUCTION</span></div>
        <div className="summary-layout"><div><p className="eyebrow">PROFESSIONAL SUMMARY</p><h2>From first commit<br/>to <em>steady state.</em></h2></div>
          <div className="summary-copy"><p className="lead-copy">I build across the product and platform boundary: customer-facing interfaces, backend services, APIs, data models and the cloud infrastructure that keeps them available. I’ve worked in Agile and DevOps teams on multi-tenant business platforms, enterprise ERP modernisation and AI/LLM infrastructure.</p><p>My core stack includes TypeScript, Python, React/Next.js, Node.js, Java Spring Boot and .NET Core. I bring deep practical experience with PostgreSQL and SQL Server, Docker and Kubernetes, Azure, Terraform and Bicep. I use testing, code review, CI/CD and OpenTelemetry-based observability as part of delivery—not as work to postpone until the end.</p><p>I’m a hands-on, delivery-focused developer. I take ownership, ask the right questions early, and value clear communication, thoughtful testing, secure implementation and code that remains maintainable after the feature ships.</p><div className="summary-foot"><span>PRODUCT-MINDED</span><span>SECURITY-CONSCIOUS</span><span>OPERATIONS-AWARE</span></div></div>
        </div>
      </section>

      <section id="experience" className="section experience-section">
        <div className="wrap"><div className="section-index"><span>02 / EXPERIENCE</span><span>THREE TEAMS · THREE CONTEXTS</span></div>
          <div className="section-title-row"><div><p className="eyebrow">PROFESSIONAL EXPERIENCE</p><h2>Built in the real<br/><em>world of delivery.</em></h2></div><p className="section-deck">My career has moved from secure banking applications, through a large ERP rewrite, into multi-tenant finance and AI platform engineering. Each role added a new layer to how I think about software in production.</p></div>
          <div className="experience-list">{experiences.map((job,index)=><article className="experience-card" key={job.company}>
            <div className="experience-rail"><span className="exp-number">0{index+1}</span><span className="exp-line"/><span className="exp-dot"/></div>
            <div className="experience-main"><div className="experience-heading"><div><p className="eyebrow">{job.period}</p><h3>{job.role}</h3><p className="company-line">{job.company} <span>·</span> {job.place}</p></div><span className="experience-tag">{index===0?'PLATFORM':index===1?'PRODUCT':'BANKING'}</span></div>
              <p className="experience-overview">{job.overview}</p>
              <h4 className="micro-heading">WHAT I DID AND DELIVERED</h4>
              <div className="achievement-grid">{job.highlights.map(([title,copy])=><div className="achievement" key={title}><span className="check-mark">↗</span><div><h5>{title}</h5><p>{copy}</p></div></div>)}</div>
              {job.outcome&&<div className="outcome-banner"><span>ROLE OUTCOME</span><p>{job.outcome}</p></div>}
              <div className="tech-stack-row"><span>TECHNOLOGIES</span><p>{job.technologies}</p></div>
            </div>
          </article>)}</div>
        </div>
      </section>

      <section id="projects" className="section projects-section wrap">
        <div className="section-index"><span>03 / SELECTED PROJECTS</span><span>CASE STUDIES WITH THE DETAILS</span></div>
        <div className="section-title-row"><div><p className="eyebrow">SYSTEMS, PROBLEMS, OUTCOMES</p><h2>Real work.<br/><em>Clear outcomes.</em></h2></div><p className="section-deck">These five case studies describe real projects I worked on in the roles above. Each explains the context, my contribution, the challenge and the outcome. The GitHub links lead to related public reference code maintained by its original owner; they are separate repositories, not the employers’ source code.</p></div>
        <div className="case-grid">{cases.map((item,index)=><article className={'case-card case-tone-'+index} key={item.n}>
          <div className="case-card-top"><span className="case-number">{item.n} / 05</span><span className="case-client">{item.client}</span><span className="project-type">PROFESSIONAL PROJECT</span></div>
          <h3>{item.title}</h3><p className="case-lead">{item.text}</p>
          <div className="case-punchline"><span>IMPACT</span><strong>{index===0?'Zero downtime · zero data incidents':index===1?'32% lower cost per token':index===2?'~25 hours saved each week':index===3?'60+ features · ~55% fewer tickets':'High-availability banking apps'}</strong></div>
          <div className="case-details">
            <section><h4><i>01</i> CONTEXT</h4><p>{item.context}</p></section>
            <section><h4><i>02</i> MY CONTRIBUTION</h4><ul>{item.contribution.map((point,i)=><li key={i}>{point}</li>)}</ul></section>
            <section><h4><i>03</i> THE CHALLENGE</h4><p>{item.challenge}</p></section>
            <section><h4><i>04</i> RESULT</h4><p>{item.outcome}</p></section>
            <section className="case-tech"><h4><i>05</i> TECHNOLOGIES & METHODS</h4><div className="chip-cloud">{item.technologies.map((tech)=><span key={tech}>{tech}</span>)}</div></section>
          </div>
          <div className="case-actions"><a className="reference-link" href={item.referenceUrl} target="_blank" rel="noreferrer">view code <span aria-hidden="true">↗</span></a>{item.liveUrl&&<a className="reference-live-link" href={item.liveUrl} target="_blank" rel="noreferrer">Live site <span aria-hidden="true">↗</span></a>}{item.docsUrl&&<a className="reference-live-link" href={item.docsUrl} target="_blank" rel="noreferrer">Documentation <span aria-hidden="true">↗</span></a>}<span className="reference-owner">{item.referenceName} · maintained by {item.referenceOwner}</span></div>
        </article>)}</div>
      </section>

      <section id="skills" className="section skills-section wrap">
        <div className="section-index"><span>04 / TOOLKIT</span><span>THE FULL SKILL INVENTORY FROM MY RESUME</span></div>
        <div className="section-title-row"><div><p className="eyebrow">TECHNICAL SKILLS</p><h2>Broad range.<br/><em>Useful depth.</em></h2></div><p className="section-deck">The work above shows how I apply these tools. Here’s the complete technical inventory, grouped by the part of delivery where I use it.</p></div>
        <div className="skill-groups">{skillGroups.map((group,index)=><article className="skill-group" key={group.title}><div className="skill-group-heading"><span>0{index+1}</span><h3>{group.title}</h3></div><div className="chip-cloud">{group.skills.map((skill)=><span key={skill}>{skill}</span>)}</div></article>)}</div>
      </section>

      <section className="soft-skills-section"><div className="wrap"><div className="section-index"><span>05 / HOW I WORK</span><span>SOFT SKILLS, IN PRACTICE</span></div>
        <div className="section-title-row"><div><p className="eyebrow">WAYS OF WORKING</p><h2>How I help a team<br/><em>move forward.</em></h2></div><p className="section-deck">The people side of engineering is part of the craft: I bring ownership, communication and steady problem-solving into the same day-to-day work as code and cloud.</p></div>
        <div className="soft-skill-grid">{softSkills.map(([title,copy],i)=><article key={title}><span>0{i+1}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
      </div></section>

      <section id="education" className="section credentials-section wrap">
        <div className="section-index"><span>06 / EDUCATION & CREDENTIALS</span><span>FOUNDATION · CONTINUOUS LEARNING</span></div>
        <div className="section-title-row"><div><p className="eyebrow">EDUCATION & CERTIFICATIONS</p><h2>Learning, then<br/><em>putting it to work.</em></h2></div><p className="section-deck">Formal education gave me my systems-development foundation. Industry credentials reflect continued learning across Azure, infrastructure as code, GitHub workflows and Scrum.</p></div>
        <div className="credential-columns"><div className="education-column"><h3 className="micro-heading">EDUCATION</h3>{education.map((item,index)=><article className="education-card" key={item.title}><span>0{index+1}</span><div><p className="eyebrow">{item.period}</p><h4>{item.title}</h4><b>{item.institution}</b><p className="education-place">{item.place}</p><p>{item.detail}</p></div></article>)}</div>
          <div className="cert-column"><h3 className="micro-heading">CERTIFICATIONS</h3>{certifications.map((credential,index)=><article className="cert-card" key={credential.name}><span className="cert-medal">✳</span><div><small>CREDENTIAL 0{index+1} · {credential.code}</small><h4>{credential.name}</h4><p className="cert-detail">{credential.detail}</p></div><span className="cert-arrow" aria-hidden="true">↗</span></article>)}<p className="credential-note">The resume lists these credentials without award dates or credential IDs, so none are inferred here.</p></div></div>
      </section>

      <section className="personal-section"><div className="wrap personal-grid"><div><div className="section-index"><span>07 / ADDITIONAL INFORMATION</span><span>BASED IN JOHANNESBURG</span></div><p className="eyebrow">PRACTICAL DETAILS</p><h2>Ready for the<br/><em>next problem.</em></h2><p className="personal-copy">Available immediately. South African citizen. Open to on-site opportunities in Sandton, Johannesburg or Menlyn, as well as hybrid or remote work. I hold a Code C1 driver’s licence and have my own reliable vehicle. References are available on request.</p></div>
        <div className="language-card"><div className="language-header"><span>LANGUAGES</span><span>11</span></div><p>Languages listed on my resume</p><div className="language-chips">{languages.map((language)=><span key={language}>{language}</span>)}</div><div className="language-note">I list languages here as resume information; fluency levels were not specified in the source document.</div></div></div></section>

      <section id="contact" className="contact-section"><div className="wrap contact-wrap"><div className="section-index"><span>08 / NEXT CHAPTER</span><span>OPEN TO OPPORTUNITIES</span></div><p className="eyebrow">LET’S BUILD SOMETHING RELIABLE</p><h2>Have a good problem<br/>that needs <em>careful work?</em></h2><p className="contact-copy">I’m available immediately and open to on-site, hybrid or remote roles. If you’re looking for a full-stack developer who can move from product interfaces into APIs, data and cloud delivery, let’s talk.</p><div className="contact-actions"><a className="button button-lime" href="mailto:musamacheke.01@gmail.com">Email Musa <span>↗</span></a><a href="https://www.linkedin.com/in/musa-macheke-2abba2315" target="_blank" rel="noreferrer">LINKEDIN ↗</a><a href={GH} target="_blank" rel="noreferrer">GITHUB ↗</a></div></div></section>
    </main>
    <footer className="site-footer"><div className="wrap footer-inner"><a className="wordmark" href="#top"><span className="wordmark-mark">M<span>.</span></span><span className="wordmark-copy">MUSA MACHEKE<small>FULL-STACK DEVELOPER</small></span></a><p>BUILT WITH INTENTION · JOHANNESBURG, SOUTH AFRICA</p><a href="#top">BACK TO TOP ↑</a></div></footer>
  </>;
}
createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);

