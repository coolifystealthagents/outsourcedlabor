import type {ReactNode} from 'react';
import data from './refresh-data.json';
import reviews from './refresh-reviews.json';
import {InnerMotion} from './inner-motion';
import servicePlaybooks from './services/service-playbooks.json';
import servicePhotoFraming from './services/service-photo-framing.json';
import serviceReviews from './services/service-reviews.json';
import { serviceBriefs, type ServiceBrief } from './services/published-service-data';
import serviceExpansion from './services/service-expansion.json';
import serviceBodyPhotos from './services/service-body-photos.json';
import ScopeExample from './services/ScopeExample';
import './inner-pages.css';
const d=data;
export type ServiceContent={slug:string;audience:string[];problem:string;inputs:string[];work:string[];outputs:string[];controls:string[];boundaries:string[];scenarios:string[];workflow:string[];faqs:{question:string;answer:string}[];extra?:{title:string;items:string[]}[]};
const c={contact:data.contact,intro:data.intro,focus:data.short,prepare:data.prepare,service:data.eyebrow};
function Button({children='Let’s discuss your needs',href='/contact-us'}:{children?:ReactNode;href?:string}){return <a className="ip-button" href={href}>{children}<span aria-hidden="true">↗</span></a>}
function Items({items}:{items:string[]}){return <ul className="ip-list">{items.map((v,i)=><li key={i}>{v}</li>)}</ul>}
export function InnerReviews(){return <section className="ip-reviews" aria-label="StealthAgents client reviews"><div className="ip-wrap ip-review-heading"><p className="ip-kicker">StealthAgents client reviews</p><h2>People make the difference.</h2></div><div className="ip-review-window"><div className="ip-review-track">{[...reviews,...reviews].map((r,i)=><blockquote key={i} aria-hidden={i>=reviews.length?true:undefined}><p>“{r.quote}”</p><cite>{r.name}</cite></blockquote>)}</div></div><p className="ip-wrap ip-review-source">Client feedback published by <a href="https://stealthagents.com/">StealthAgents</a>, our parent company.</p></section>}
export function Team(){return <section className="ip-team" aria-labelledby="ip-team-title"><div className="ip-wrap ip-team-grid"><figure><img src="/refresh-20261113/bacolod-team.png" width="953" height="540" alt="The StealthAgents team together in Bacolod" loading="lazy"/><figcaption>The people behind your support.</figcaption></figure><div><a className="ip-parent-logo" href="https://stealthagents.com/"><img src="/refresh-20261113/stealth-agents-logo.png" width="149" height="50" alt="StealthAgents"/></a><p className="ip-kicker">Our parent company</p><h2 id="ip-team-title">A real team.<br/>A shared commitment.</h2><p>{d.brand} is a StealthAgents subsidiary. StealthAgents recruits, employs, and supports the professionals delivering your work, with help through matching, onboarding, and ongoing account support.</p><p>You bring the goals and retain the decisions. We help organize the people and day-to-day support around them.</p><a className="ip-text-link" href="https://stealthagents.com/">Meet StealthAgents ↗</a></div></div></section>}
type ServicePresentation = { title: string; description: string; image: string; alt: string; position?: string };

function WorkflowIcon({index}: {index: number}) {
  const paths = [
    <path key="intake" d="M9 3h6v4H9zM9 5H6v16h12V5h-3M9 12h6M9 16h4"/>,
    <path key="check" d="M4 7h16M4 12h10M4 17h8M17 15l2 2 3-4"/>,
    <path key="handoff" d="M7 3h8l4 4v14H7zM15 3v5h4M10 14l2 2 4-4"/>,
  ];
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{paths[index]}</svg>;
}

export function ServiceDetail({content:s, brief, presentation}: {content:ServiceContent; brief?:ServiceBrief; presentation?:ServicePresentation}) {
  const photo = presentation ?? d.services.find(x=>x.slug===s.slug)!;
  const expansion = serviceExpansion[s.slug as keyof typeof serviceExpansion];
  const bodyPhoto = serviceBodyPhotos[s.slug as keyof typeof serviceBodyPhotos];
  const related = expansion.related.map(slug => ({ slug, title: d.services.find(service => service.slug === slug)?.title ?? serviceBriefs[slug]!.title, lead: servicePlaybooks[slug as keyof typeof servicePlaybooks].lead }));
  const playbook = servicePlaybooks[s.slug as keyof typeof servicePlaybooks];
  const framing = servicePhotoFraming[s.slug as keyof typeof servicePhotoFraming];
  const review = serviceReviews[s.slug as keyof typeof serviceReviews];
  const image = brief?.photo ?? photo.image;
  const alt = brief?.alt ?? photo.alt;
  const portrait = framing.height > framing.width;
  const scope = presentation ? playbook.scope : s.work;
  const outputs = [...new Set([...s.outputs, ...(brief ? [brief.deliverable] : [])])];
  const originalFaqs = [...s.faqs, ...(brief && !presentation ? brief.questions : [])];
  const faqs = [...originalFaqs.filter((value,index,all)=>all.findIndex(x=>x.question===value.question)===index), playbook.faq, expansion.faq];
  const reviewFaq = review ? {question:'Who reviews this exception?',answer:`${review.owner}. Keep the item open with its source references and next action until the owner confirms the outcome.`} : undefined;
  const schema = {'@context':'https://schema.org','@graph':[
    {'@type':'Service',name:photo.title,description:photo.description,url:'https://'+d.domain+'/services/'+s.slug,image:'https://'+d.domain+image,provider:{'@type':'Organization',name:d.brand,url:'https://'+d.domain}},
    {'@type':'FAQPage',mainEntity:[...faqs,...(reviewFaq?[reviewFaq]:[])].map(x=>({'@type':'Question',name:x.question,acceptedAnswer:{'@type':'Answer',text:x.answer}}))}
  ]};
  const workflowTitles = ['Confirm the work','Prepare and check','Return the handoff'];
  const nativeScenarios = presentation ? [] : s.scenarios;
  const extraHandoff = brief?.workflow.filter(step=>step.title==='Additional handoff detail') ?? [];

  return <div className={'ip-page ip-service ip-'+d.theme} data-service-editorial-page="">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>
    <InnerMotion/>
    <header className="ip-service-hero ip-wrap" data-photo-frame={portrait?'square':'landscape'} aria-labelledby="service-title">
      <div className="ip-service-heading">
        <a className="ip-back" href="/services">← All services</a>
        <h1 id="service-title">{photo.title}</h1>
        <p className="ip-lead">{playbook.lead}</p>
        <div className="ip-actions"><Button>Discuss this service</Button><a className="ip-text-link" href="#scope">Explore the scope ↓</a></div>
      </div>
      <figure className="ip-service-photo" style={{aspectRatio:portrait?'1 / 1':`${framing.width} / ${framing.height}`}}>
        <img src={image} style={{objectPosition:framing.position}} alt={alt} width={framing.width} height={framing.height} fetchPriority="high"/>
      </figure>
    </header>

    <nav className="ip-wrap service-layout-jumps" aria-label="On this service page">
      <a href="#scope">Scope</a><a href="#mapped-handoff">Responsibilities</a><a href="#mapped-workflow">Workflow</a><a href="#mapped-example">Use cases</a><a href="#mapped-faq">FAQ</a>
    </nav>

    <section className="ip-wrap ip-fit ol-overview" id="scope">
      <div><h2>Where this support helps</h2><p className="ip-intro">{expansion.overview}</p><p className="ip-audience">{presentation?playbook.audience:s.audience.join(' ')}</p>{!presentation&&<p>{s.problem}</p>}</div>
      <div className="ol-challenge"><h3>Common business challenges</h3><p>{expansion.challenge}</p><h3>Operational benefits</h3><p>{playbook.benefit}</p></div>
    </section>

    <section className="ip-scope" id="mapped-handoff"><div className="ip-wrap">
      <div className="ip-section-heading"><h2>What you can delegate</h2></div>
      <div className="ip-scope-grid">
        <article><h3>Key responsibilities</h3><Items items={scope}/><h3 className="ol-daily-title">Daily tasks and workloads</h3><Items items={expansion.dailyTasks}/></article>
        <article><h3>What you receive</h3><p>{playbook.handoff}</p><Items items={outputs}/></article>
      </div>
      <details className="ip-inputs" open><summary>What to prepare</summary><p>{playbook.starter}</p>{!presentation&&<Items items={s.inputs}/>}</details>
    </div></section>

    <section className="ip-wrap ol-integration" aria-labelledby="integration-title">
      <figure className="ol-context-photo"><img src={bodyPhoto.src} srcSet={`${bodyPhoto.small} 640w, ${bodyPhoto.src} 1200w`} sizes="(max-width: 700px) calc(100vw - 36px), 440px" width="1200" height="800" alt={bodyPhoto.alt} loading="lazy" decoding="async"/></figure>
      <div><h2 id="integration-title">Fit into your existing operations</h2><h3>Tools and systems</h3><p>{expansion.tools}</p><h3>Who this service supports</h3><Items items={expansion.industries}/></div>
    </section>

    <section className="ip-wrap ip-workflow" id="mapped-workflow">
      <div className="ip-section-heading"><h2>How the work runs</h2></div>
      <ol className="ip-workflow-grid">{playbook.workflow.map((step,i)=><li key={step}><span className="ip-workflow-icon"><WorkflowIcon index={i}/></span><h3>{workflowTitles[i]}</h3><p>{step}</p></li>)}</ol>
      <div className="ol-staffing"><article><h3>Staffing and onboarding</h3><p>{expansion.onboarding}</p></article><article><h3>Communication and performance management</h3><p>{expansion.performance}</p></article></div>
      {!presentation&&s.workflow.length>0&&<details className="ip-inputs"><summary>Plan the first sample</summary><Items items={s.workflow}/></details>}
    </section>

    <section className="ip-wrap ip-quality">
      <div className="ip-sticky-title"><h2>Quality and decision boundaries</h2><p>Work is reviewed against the source records, agreed instructions and approval limits.</p><a className="ip-text-link" href="/contact-us">Plan your support ↗</a></div>
      <div className="ip-quality-content"><article><h3>Quality checks</h3><Items items={s.controls}/></article><article><h3>Decisions stay with you</h3><Items items={presentation?['The named owner retains approval authority for consequential decisions and policy exceptions.','Keep unresolved records open until the responsible reviewer confirms the outcome.']:s.boundaries}/></article></div>
    </section>

    <section className="ip-scenarios" id="mapped-example"><div className="ip-wrap">
      <h2>Practical use cases</h2>
      {nativeScenarios.length>0&&<div className="ip-scenario-grid" data-native-scenarios="">{nativeScenarios.map(x=><article key={x}><p>{x}</p></article>)}</div>}
      <div className="ip-scenario-grid" data-review-cases="">
        {brief&&<article><h3>A worked example</h3><p>{brief.example}</p></article>}
        {review&&<article><h3>Review a routine exception</h3><p data-service-review="">{review.scenario}</p><p><strong>Review packet.</strong> {review.evidence}.</p><p><strong>Before closing the item.</strong> {review.check}. Record the outcome alongside the source records.</p></article>}
      </div>
    </div></section>

    {extraHandoff.map(step=><section className="ip-wrap ip-extra" key={step.title}><h2>Additional handoff detail</h2><p>{step.description}</p></section>)}
    {s.extra?.map(x=><section className="ip-wrap ip-extra" key={x.title}><h2>{x.title}</h2><Items items={x.items}/></section>)}
    {brief&&<div className="ip-wrap ol-scope-example"><ScopeExample id={brief.title}/></div>}

    <section className="ip-wrap ip-faq" id="mapped-faq">
      <div><h2>Frequently asked questions</h2><p>Questions about {photo.title.toLowerCase()} scope, review and authority.</p></div>
      <div>{faqs.map(x=><details key={x.question}><summary>{x.question}</summary><p>{x.answer}</p></details>)}{reviewFaq&&<details data-service-review-faq=""><summary>{reviewFaq.question}</summary><p>{reviewFaq.answer}</p></details>}</div>
    </section>

    <section className="ip-wrap ip-related">
      <div className="ip-section-heading"><h2>Related services</h2></div>
      <div className="ip-related-grid ol-related-links">{related.map(x=><a href={'/services/'+x.slug} key={x.slug}><h3>{x.title}</h3><p>{x.lead}</p><span>Explore service ↗</span></a>)}</div>
    </section>

    <section className="ip-closing"><div className="ip-wrap">
      <div><h2>Plan your first handoff</h2><p>Book a free discovery call to discuss {photo.title.toLowerCase()}, your systems, the first work sample and how the role fits into your team.</p></div>
      <Button>Book a free discovery call</Button>
    </div></section>
  </div>;
}
export function ContactExperience({children}:{children:ReactNode}){return <div className={'ip-page ip-contact ip-'+d.theme}><InnerMotion/><section className="ip-wrap ip-contact-grid"><aside><div className="ip-contact-top"><p className="ip-kicker">Let’s talk</p><h1>{c.contact}</h1><p className="ip-lead">{c.intro}</p></div><div className="ip-contact-note"><p className="ip-kicker">A useful first conversation</p><h2>Start with the work.<br/>We’ll take it from there.</h2><p>No polished brief needed. A few practical details help us understand the role, the skills, and the support that would make your day easier.</p><Items items={c.prepare}/><p className="ip-no-pressure">A free consultation. A clear starting point.</p></div></aside><div className="ip-form-panel" id="consultation-form"><p className="ip-kicker">Tell us what you need</p><h2>Book a free consultation</h2><p className="ip-form-intro">Share your details below. After your request is accepted, you can choose a time to talk.</p>{children}<p className="ip-privacy-note">Your details are used to respond to your request. <a href="/privacy">Privacy Policy</a></p></div></section><Team/><InnerReviews/><section className="ip-wrap ip-next"><div><p className="ip-kicker">What happens next</p><h2>A thoughtful start,<br/>a clearer way forward.</h2></div><div><article><h3>Talk through the work</h3><p>We discuss your priorities, tools, working hours, and the tasks that need a dependable owner.</p></article><article><h3>Shape the right role</h3><p>Agree on responsibilities, review points, and the decisions that stay with your team before adding capacity.</p></article><article><h3>Begin with a clear handoff</h3><p>Plan onboarding around a focused workflow, useful instructions, and regular feedback from your manager.</p></article></div></section><section className="ip-wrap ip-faq"><div><p className="ip-kicker">A few common questions</p><h2>Come with questions.<br/>Leave with a direction.</h2></div><div><details><summary>Do I need a complete job description?</summary><p>No. Tell us what takes time, where work gets stuck, and what a useful outcome would look like. We can work through the role together.</p></details><details><summary>Can we start with a single service?</summary><p>Yes. A focused first workflow helps establish expectations and a manageable review rhythm before you consider additional responsibilities.</p></details><details><summary>What should I include in the form?</summary><p>Describe the work, systems, team size, and desired timing. Please keep credentials, private customer records, and sensitive personal information out of the form.</p></details><details><summary>Who makes the final decisions?</summary><p>Your organization keeps business approvals, account ownership, and any licensed or regulated decisions. Your assistant works within the responsibilities you approve.</p></details></div></section></div>}
