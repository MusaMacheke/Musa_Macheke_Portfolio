import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import { GH, cases, repositories, experiences, skillGroups, softSkills, education, certifications, languages } from './content.js';
function Arrow({ diagonal = false }) { return <span aria-hidden="true" className="arrow">{diagonal ? '↗' : '→'}</span>; }
function GithubMark() { return <svg aria-hidden="true" viewBox="0 0 24 24" className="github-icon" fill="currentColor"><path d="M12 .8a11.2 11.2 0 0 0-3.54 21.82c.56.1.77-.24.77-.54v-2.1c-3.14.68-3.8-1.33-3.8-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.16 1.74 1.16 1.01 1.73 2.65 1.23 3.3.94.1-.73.4-1.23.72-1.52-2.51-.28-5.15-1.26-5.15-5.6 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.14-1.45 3.08-1.15 3.08-1.15.62 1.55.23 2.7.12 2.98.72.79 1.15 1.79 1.15 3.02 0 4.35-2.64 5.31-5.16 5.59.41.35.77 1.04.77 2.1v3.1c0 .3.2.65.78.54A11.2 11.2 0 0 0 12 .8Z"/></svg>; }

function ProjectDemo({ project, onClose }) {
  const [tenant, setTenant] = React.useState('Northstar Bank');
  const [prompt, setPrompt] = React.useState('Summarize this quarter’s payment trends');
  const [model, setModel] = React.useState('Swift-8B');
  const [gatewayResult, setGatewayResult] = React.useState('');
  const [agentStatus, setAgentStatus] = React.useState('Awaiting approval');
  const [audit, setAudit] = React.useState(['Agent requested: provision a staging environment']);
  const [stock, setStock] = React.useState([24, 11, 38]);
  const [orders, setOrders] = React.useState(3);
  const [selectedBankTab, setSelectedBankTab] = React.useState('Overview');
  const [toast, setToast] = React.useState('');
  const showToast = (message) => { setToast(message); window.setTimeout(() => setToast(''), 2400); };
  const tenants = { 'Northstar Bank': ['Business account · •• 0824', 'Savings account · •• 1946', 'Client settlement · •• 7512'], 'Cedar Finance': ['Operating account · •• 1190', 'Merchant clearing · •• 5421'] };
  return <div className="demo-backdrop" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}><section className="demo-window" role="dialog" aria-modal="true" aria-labelledby="demo-title"><div className="demo-window-bar"><span className="window-lights"><i/><i/><i/></span><span>BUILD / RUN / INSPECT</span><button onClick={onClose} aria-label="Close live project demo">×</button></div><div className="demo-content"><div className="demo-heading"><div><p className="eyebrow">LIVE BROWSER DEMO · SAMPLE DATA</p><h2 id="demo-title">{cases[project].title}</h2></div><span className="demo-chip"><i/> INTERACTIVE</span></div>
    {project === 0 && <div className="mini-app tenant-app"><div className="mini-sidebar"><b>ledger<span>●</span></b><small>WORKSPACE</small><a className="selected">◈ &nbsp; Accounts</a><a>↗ &nbsp; Transfers</a><a>☷ &nbsp; Activity</a><div className="sidebar-tenant"><small>ACTIVE TENANT</small><select value={tenant} onChange={(e) => setTenant(e.target.value)}>{Object.keys(tenants).map((x) => <option key={x}>{x}</option>)}</select></div></div><div className="mini-main"><div className="mini-app-top"><span>Accounts / All accounts</span><span>Protected by row-level security ◉</span></div><h3>{tenant}</h3><p>Only accounts scoped to the selected tenant are returned.</p><div className="account-list">{tenants[tenant].map((item, index) => <div key={item}><span className="account-symbol">{['↗','◉','↔'][index%3]}</span><strong>{item.split(' · ')[0]}<small>{item.split(' · ')[1]}</small></strong><span className="secure-tag">TENANT VERIFIED</span></div>)}</div><div className="security-note"><span>✓</span> Tenant context is checked before data access. Switch tenants to see the isolated account set.</div></div></div>}
    {project === 1 && <div className="mini-app gateway-app"><div className="gateway-top"><span>MODEL ROUTER <b>● ONLINE</b></span><span>REQUESTS THIS SESSION <strong>01,284</strong></span></div><div className="gateway-body"><label>YOUR REQUEST<textarea value={prompt} onChange={(e)=>setPrompt(e.target.value)} rows="3"/></label><div className="gateway-controls"><label>ROUTE TO<select value={model} onChange={(e)=>setModel(e.target.value)}><option>Swift-8B</option><option>Reasoner-70B</option><option>Hosted fallback</option></select></label><button className="mini-button" onClick={()=>{setGatewayResult(`Routed to ${model}. Usage metered, quota checked and request logged with an idempotency key.`);}}>Run request <Arrow/></button></div>{gatewayResult&&<div className="gateway-result"><span>✓ REQUEST COMPLETED · 184 TOKENS · 42 MS</span><p>{gatewayResult}</p><small>Fallback route available · Duplicate delivery protected · Trace ID: trc_72fa</small></div>}</div><div className="meter-row"><span>MONTHLY QUOTA</span><div><i/></div><b>68%</b></div></div>}
    {project === 2 && <div className="mini-app agent-app"><div className="agent-context"><span className="agent-avatar">✳</span><div><b>Platform helper</b><small>Agent session · staging request</small></div><span className="approval-pill">● HUMAN REVIEW</span></div><div className="agent-request"><small>PROPOSED ACTION</small><h3>Provision a staging environment</h3><p>The agent wants to create a temporary staging environment for the payments service. This action is on the approved tools list and requests no production access.</p><div className="permission-row"><span>✓ ALLOWED TOOL</span><span>✓ POLICY PASSED</span><span>✓ NO SECRET VALUES</span></div>{agentStatus==='Awaiting approval'?<div className="approval-actions"><button className="approve" onClick={()=>{setAgentStatus('Approved · completed');setAudit((x)=>[...x,'Approved by Musa · staging environment provisioned']);}}>Approve & run <Arrow/></button><button className="reject" onClick={()=>{setAgentStatus('Declined');setAudit((x)=>[...x,'Declined by Musa · action blocked']);}}>Decline</button></div>:<div className="agent-done">✓ {agentStatus}</div>}</div><div className="audit-trail"><b>APPEND-ONLY AUDIT TRAIL</b>{audit.map((entry,i)=><p key={i}><span>10:{42+i} AM</span>{entry}</p>)}</div></div>}
    {project === 3 && <div className="mini-app erp-app"><div className="erp-top"><div><small>INVENTORY / WAREHOUSE 04</small><h3>Stock overview</h3></div><button className="mini-button" onClick={()=>setOrders((n)=>n+1)}>＋ Create order</button></div><div className="erp-stats"><div><small>OPEN ORDERS</small><b>{String(orders).padStart(2,'0')}</b><span>Across all customers</span></div><div><small>STOCK VALUE</small><b>R 284,920</b><span>3 tracked products</span></div><div><small>LOW STOCK</small><b>{stock.filter((n)=>n<15).length}</b><span>Needs replenishment</span></div></div><div className="stock-table"><div className="stock-header"><span>PRODUCT</span><span>SKU</span><span>IN STOCK</span><span>STATUS</span><span/></div>{['Hydraulic pump','Control unit','Filter assembly'].map((name,i)=><div className="stock-row" key={name}><b>{name}</b><span>ERP-0{i+1}48</span><strong>{stock[i]} units</strong><span className={stock[i]<15?'stock-low':'stock-ok'}>{stock[i]<15?'Reorder':'Healthy'}</span><button onClick={()=>setStock((values)=>values.map((value,j)=>j===i?value+1:value))} aria-label={`Receive one ${name}`}>+1</button></div>)}</div><p className="erp-footnote">Demo action: receive one unit into inventory or create a draft customer order.</p></div>}
    {project === 4 && <div className="mini-app bank-app"><div className="bank-nav"><b>northstar<span>✦</span></b><div>{['Overview','Payments','Statements'].map((tab)=><button onClick={()=>setSelectedBankTab(tab)} className={selectedBankTab===tab?'current':''} key={tab}>{tab}</button>)}</div><span className="avatar-small">MM</span></div><div className="bank-content"><small>BUSINESS ACCOUNT · •• 0824</small><h3>{selectedBankTab==='Overview'?'Good morning, Musa':selectedBankTab}</h3><div className="balance-card"><span>AVAILABLE BALANCE</span><strong>R 248,590<span>.00</span></strong><small>Updated just now · Secure session active</small></div><div className="bank-actions"><button onClick={()=>showToast('Secure payment flow opened for a demo beneficiary.')}>↗ &nbsp; Pay</button><button onClick={()=>showToast('Transfer form opened. No real funds are moved.')}>⇄ &nbsp; Transfer</button><button onClick={()=>showToast('Your statement is ready in this demo.')}>↓ &nbsp; Statement</button></div><div className="transaction-row"><b>Recent activity</b><span>VIEW ALL →</span></div>{['Salary payment','Cloud services','Office supplies'].map((x,i)=><div className="transaction" key={x}><i>{['↙','↗','↗'][i]}</i><span>{x}<small>{['Today, 09:21','Yesterday','05 May'][i]}</small></span><b>{i===0?'+ R 42,500':`− R ${(i+1)*1280}.00`}</b></div>)}</div>{toast&&<div className="toast">✓ {toast}</div>}</div>}
    <div className="demo-foot"><span>DEMONSTRATION UI · SAMPLE DATA ONLY</span><span>Built from the experience described in the resume</span></div></div></section></div>;
}

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [activeDemo, setActiveDemo] = React.useState(null);
  const [repoFilter, setRepoFilter] = React.useState('All');
  const filters = ['All', 'TypeScript', 'Dart'];
  const shownRepos = repositories.filter((repo) => repoFilter === 'All' || repo.tech.includes(repoFilter));

  return <>
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label="Musa Macheke, back to top"><span className="wordmark-mark">M<span>.</span></span><span className="wordmark-copy">MUSA MACHEKE<small>FULL-STACK DEVELOPER</small></span></a>
      <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span/><span/></button>
      <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
        {[['Story','#summary'],['Experience','#experience'],['Projects','#projects'],['Skills','#skills'],['Education','#education']].map(([name,href])=><a key={name} href={href} onClick={()=>setMenuOpen(false)}>{name}</a>)}
        <a className="nav-contact" href="#contact" onClick={()=>setMenuOpen(false)}>Let’s talk <span>↗</span></a>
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
        <div className="section-title-row"><div><p className="eyebrow">SYSTEMS, PROBLEMS, OUTCOMES</p><h2>What I worked on.<br/><em>What I changed.</em></h2></div><p className="section-deck">These case studies turn the project notes in my resume into a fuller account of the context, my contribution, the hard parts, the tools and the outcome. Expand any area or try the interactive walkthrough.</p></div>
        <div className="case-grid">{cases.map((item,index)=><article className={'case-card case-tone-'+index} key={item.n}>
          <div className="case-card-top"><span className="case-number">{item.n} / 05</span><span className="case-client">{item.client}</span></div>
          <h3>{item.title}</h3><p className="case-lead">{item.text}</p>
          <div className="case-punchline"><span>IMPACT</span><strong>{index===0?'Zero downtime · zero data incidents':index===1?'32% lower cost per token':index===2?'~25 hours saved each week':index===3?'60+ features · ~55% fewer tickets':'High-availability banking apps'}</strong></div>
          <div className="case-details">
            <section><h4><i>01</i> CONTEXT</h4><p>{item.context}</p></section>
            <section><h4><i>02</i> MY CONTRIBUTION</h4><ul>{item.contribution.map((point,i)=><li key={i}>{point}</li>)}</ul></section>
            <section><h4><i>03</i> THE CHALLENGE</h4><p>{item.challenge}</p></section>
            <section><h4><i>04</i> RESULT</h4><p>{item.outcome}</p></section>
            <section className="case-tech"><h4><i>05</i> TECHNOLOGIES & METHODS</h4><div className="chip-cloud">{item.technologies.map((tech)=><span key={tech}>{tech}</span>)}</div></section>
          </div>
          <div className="case-actions"><button className="demo-button" onClick={()=>setActiveDemo(index)}>Try the sample-data demo <span>↗</span></button><a href={GH+'/Musa_Macheke_Portfolio/blob/main/resume-project-demos/README.md#'+item.source} target="_blank" rel="noreferrer">GitHub project notes ↗</a></div>
          <p className="sample-disclaimer">The walkthrough is an original portfolio demonstration using fictional sample data. It is not the employer’s production system or source code.</p>
        </article>)}</div>
      </section>

      <section className="repositories-section">
        <div className="wrap"><div className="section-index"><span>04 / PUBLIC CODE</span><span>LINKED TO THE ORIGINAL REPOSITORIES</span></div>
          <div className="section-title-row"><div><p className="eyebrow">GITHUB PROJECTS</p><h2>Real repos.<br/><em>Open to explore.</em></h2></div><a className="all-repos-link" href={GH+'?tab=repositories'} target="_blank" rel="noreferrer">Browse Musa’s GitHub ↗</a></div>
          <div className="repo-filters" aria-label="Filter public repositories">{filters.map((filter)=><button key={filter} className={repoFilter===filter?'is-active':''} onClick={()=>setRepoFilter(filter)}>{filter==='All'?'All repositories':filter}</button>)}</div>
          <div className="repo-grid">{shownRepos.map((repo,index)=><a className="repo-card" key={repo.name} href={repo.url} target="_blank" rel="noreferrer"><div className="repo-card-meta"><span>0{index+1} / {repo.type}</span><b>↗</b></div><h3>{repo.name}</h3><p>{repo.desc}</p><div className="chip-cloud">{repo.tech.map((tech)=><span key={tech}>{tech}</span>)}</div><div className="repo-open">OPEN REPOSITORY <span>→</span></div></a>)}</div>
          <p className="repo-footnote">These four cards link to public repositories in my GitHub account. The five resume case studies above describe work delivered within employers and are presented here as sample-data demonstrations, not as employer-owned code.</p>
        </div>
      </section>

      <section id="skills" className="section skills-section wrap">
        <div className="section-index"><span>05 / TOOLKIT</span><span>THE FULL SKILL INVENTORY FROM MY RESUME</span></div>
        <div className="section-title-row"><div><p className="eyebrow">TECHNICAL SKILLS</p><h2>Broad range.<br/><em>Useful depth.</em></h2></div><p className="section-deck">The work above shows how I apply these tools. Here’s the complete technical inventory, grouped by the part of delivery where I use it.</p></div>
        <div className="skill-groups">{skillGroups.map((group,index)=><article className="skill-group" key={group.title}><div className="skill-group-heading"><span>0{index+1}</span><h3>{group.title}</h3></div><div className="chip-cloud">{group.skills.map((skill)=><span key={skill}>{skill}</span>)}</div></article>)}</div>
      </section>

      <section className="soft-skills-section"><div className="wrap"><div className="section-index"><span>06 / HOW I WORK</span><span>SOFT SKILLS, IN PRACTICE</span></div>
        <div className="section-title-row"><div><p className="eyebrow">WAYS OF WORKING</p><h2>How I help a team<br/><em>move forward.</em></h2></div><p className="section-deck">The people side of engineering is part of the craft: I bring ownership, communication and steady problem-solving into the same day-to-day work as code and cloud.</p></div>
        <div className="soft-skill-grid">{softSkills.map(([title,copy],i)=><article key={title}><span>0{i+1}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
      </div></section>

      <section id="education" className="section credentials-section wrap">
        <div className="section-index"><span>07 / EDUCATION & CREDENTIALS</span><span>FOUNDATION · CONTINUOUS LEARNING</span></div>
        <div className="section-title-row"><div><p className="eyebrow">EDUCATION & CERTIFICATIONS</p><h2>Learning, then<br/><em>putting it to work.</em></h2></div><p className="section-deck">Formal education gave me my systems-development foundation. Industry credentials reflect continued learning across Azure, infrastructure as code, GitHub workflows and Scrum.</p></div>
        <div className="credential-columns"><div className="education-column"><h3 className="micro-heading">EDUCATION</h3>{education.map((item,index)=><article className="education-card" key={item.title}><span>0{index+1}</span><div><p className="eyebrow">{item.period}</p><h4>{item.title}</h4><b>{item.institution}</b><p className="education-place">{item.place}</p><p>{item.detail}</p></div></article>)}</div>
          <div className="cert-column"><h3 className="micro-heading">CERTIFICATIONS</h3>{certifications.map((credential,index)=><article className="cert-card" key={credential.name}><span className="cert-medal">✳</span><div><small>CREDENTIAL 0{index+1} · {credential.code}</small><h4>{credential.name}</h4><p className="cert-detail">{credential.detail}</p></div><span className="cert-arrow" aria-hidden="true">↗</span></article>)}<p className="credential-note">The resume lists these credentials without award dates or credential IDs, so none are inferred here.</p></div></div>
      </section>

      <section className="personal-section"><div className="wrap personal-grid"><div><div className="section-index"><span>08 / ADDITIONAL INFORMATION</span><span>BASED IN JOHANNESBURG</span></div><p className="eyebrow">PRACTICAL DETAILS</p><h2>Ready for the<br/><em>next problem.</em></h2><p className="personal-copy">Available immediately. South African citizen. Open to on-site opportunities in Sandton, Johannesburg or Menlyn, as well as hybrid or remote work. I hold a Code C1 driver’s licence and have my own reliable vehicle. References are available on request.</p></div>
        <div className="language-card"><div className="language-header"><span>LANGUAGES</span><span>11</span></div><p>Languages listed on my resume</p><div className="language-chips">{languages.map((language)=><span key={language}>{language}</span>)}</div><div className="language-note">I list languages here as resume information; fluency levels were not specified in the source document.</div></div></div></section>

      <section id="contact" className="contact-section"><div className="wrap contact-wrap"><div className="section-index"><span>09 / NEXT CHAPTER</span><span>OPEN TO OPPORTUNITIES</span></div><p className="eyebrow">LET’S BUILD SOMETHING RELIABLE</p><h2>Have a good problem<br/>that needs <em>careful work?</em></h2><p className="contact-copy">I’m available immediately and open to on-site, hybrid or remote roles. If you’re looking for a full-stack developer who can move from product interfaces into APIs, data and cloud delivery, let’s talk.</p><div className="contact-actions"><a className="button button-lime" href="mailto:musamacheke.01@gmail.com">Email Musa <span>↗</span></a><a href="https://www.linkedin.com/in/musa-macheke-2abba2315" target="_blank" rel="noreferrer">LINKEDIN ↗</a><a href={GH} target="_blank" rel="noreferrer">GITHUB ↗</a></div></div></section>
    </main>
    <footer className="site-footer"><div className="wrap footer-inner"><a className="wordmark" href="#top"><span className="wordmark-mark">M<span>.</span></span><span className="wordmark-copy">MUSA MACHEKE<small>FULL-STACK DEVELOPER</small></span></a><p>BUILT WITH INTENTION · JOHANNESBURG, SOUTH AFRICA</p><a href="#top">BACK TO TOP ↑</a></div></footer>
    {activeDemo!==null&&<ProjectDemo project={activeDemo} onClose={()=>setActiveDemo(null)}/>}
  </>;
}
createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);


