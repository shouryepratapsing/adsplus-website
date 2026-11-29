import React, {useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {Cloud, ArrowDownRight, ArrowRight, AudioLines, Check, ChevronDown, CircleHelp, Chrome, Clock3, CreditCard, EyeOff, Layers3, LockKeyhole, Menu, Play, ShieldCheck, Sparkles, Wallet, X} from 'lucide-react';
import './styles.css';
import { SonarGrid } from './components/ui/sonar-grid';

const faqs = [
  ['How does Ads+ work?', 'When a supported AI experience is waiting or responding, an eligible sponsored placement may appear. The demo on this page illustrates possible layouts; actual placements depend on the installed product and partner integrations.'],
  ['Does it read or save my AI conversations?', 'This prototype does not connect to any AI service and does not collect conversations. Before launch, the production extension must clearly document its permissions, data handling, retention, and opt-out controls.'],
  ['How are rewards calculated?', 'The example shows a base share and separate possible bonuses. Final rates, eligibility, and the source of each reward must be defined in published terms and verified against real revenue.'],
  ['Can I withdraw money now?', 'Not in this demo. The dashboard uses sample numbers only. Real withdrawals require verified accounts, a secure server-side ledger, identity and payout checks where applicable, and a working payment provider.'],
  ['Is the browser extension available?', 'The Chrome and app buttons are preview links for now. They should be connected to official store listings only after the extension and app are ready for review.']
];
function Reveal({children, className=''}) { const [show,setShow]=useState(false); useEffect(()=>{const el=ref.current; if(!el)return; const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){setShow(true);io.disconnect()}},{threshold:.12});io.observe(el);return()=>io.disconnect()},[]); const ref=React.useRef(null); return <div ref={ref} className={`reveal ${show?'visible':''} ${className}`}>{children}</div> }

function SonarBackground(){
 const canvasRef=React.useRef(null);
 useEffect(()=>{
  const canvas=canvasRef.current;
  if(!canvas)return;
  const ctx=canvas.getContext('2d');
  if(!ctx)return;
  let w=0,h=0,raf=0,last=0,ring={x:0,y:0,t:0},alive=false;
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const resize=()=>{
   const r=canvas.getBoundingClientRect();
   w=r.width;h=r.height;
   const d=Math.min(window.devicePixelRatio||1,2);
   canvas.width=Math.max(1,Math.round(w*d));
   canvas.height=Math.max(1,Math.round(h*d));
   ctx.setTransform(d,0,0,d,0,0);
   if(!alive){ring={x:w*.52,y:h*.56,t:performance.now()-500};alive=true}
   draw(performance.now());
  };
  const draw=(now)=>{
   ctx.clearRect(0,0,w,h);
   const gap=25, d=1.25, age=(now-ring.t)/1000, radius=age*180;
   for(let x=12;x<w;x+=gap)for(let y=12;y<h;y+=gap){
    const dist=Math.hypot(x-ring.x,y-ring.y);
    const energy=reduce?0:Math.max(0,1-Math.abs(dist-radius)/75)*(1-Math.min(age/7,1));
    ctx.beginPath();
    ctx.arc(x,y,d+energy*1.5,0,Math.PI*2);
    ctx.fillStyle='rgba(177,164,255,'+(0.17+energy*.65)+')';
    ctx.fill();
   }
   if(!reduce&&now-last>2600){
    ring={x:w*(.25+Math.random()*.5),y:h*(.25+Math.random()*.5),t:now};last=now;
   }
   if(!reduce)raf=requestAnimationFrame(draw);
  };
  resize();
  const ro=new ResizeObserver(resize);ro.observe(canvas);
  const tap=e=>{const r=canvas.getBoundingClientRect();ring={x:e.clientX-r.left,y:e.clientY-r.top,t:performance.now()};last=performance.now()};
  canvas.addEventListener('pointerdown',tap);
  return ()=>{cancelAnimationFrame(raf);ro.disconnect();canvas.removeEventListener('pointerdown',tap)};
 },[]);
 return <div className="sonar-bg" aria-hidden="true"><canvas ref={canvasRef}/></div>;
}

function PublicFeedback(){
 const [message,setMessage]=useState('');
 const [sending,setSending]=useState(false);
 const [status,setStatus]=useState('');
 const submit=async(event)=>{
  event.preventDefault();
  const clean=message.trim();
  if(!clean||Array.from(clean).length>2000||sending)return;
  setSending(true);setStatus('');
  try{
   const response=await fetch('https://api.adsplusprof.me/v1/feedback',{
    method:'POST',
    headers:{'Content-Type':'application/json','Accept':'application/json'},
    body:JSON.stringify({message:clean}),
    credentials:'omit'
   });
   let data={};try{data=await response.json()}catch{}
   if(!response.ok)throw new Error(data.error||'Feedback could not be sent. Please try again.');
   setMessage('');
   setStatus('Sent. Thank you for your feedback.');
  }catch(error){setStatus(error.message||'Feedback could not be sent. Please try again.');}
  finally{setSending(false);}
 };
 return <section className="public-feedback" id="feedback">
  <div className="wrap public-feedback-inner">
   <div><div className="eyebrow">WE READ YOUR MESSAGES</div><h2>Tell us what you think.</h2><p>Have an idea or something we should improve? Send us a message.</p></div>
   <form className="public-feedback-form" onSubmit={submit}>
    <label htmlFor="adsplus-public-feedback">Your message</label>
    <textarea id="adsplus-public-feedback" value={message} onChange={event=>setMessage(event.target.value)} maxLength={2000} placeholder="Write your feedback…" required/>
    <button className="button primary" type="submit" disabled={!message.trim()||sending}>{sending?'Sending…':'Send'}</button>
    {status&&<p className="public-feedback-status" role="status">{status}</p>}
   </form>
  </div>
 </section>;
}

function App(){
 const [demo,setDemo]=useState('01'),[faq,setFaq]=useState(0),[admin,setAdmin]=useState(false),[mobile,setMobile]=useState(false),[muted,setMuted]=useState(true);
 const demoData=[{id:'01',title:'A sponsored link',tag:'AFTER THE ANSWER',desc:'A quiet, clearly labelled recommendation appears after the assistant response.',type:'link',brand:'NORTHSTAR',copy:'A little more room to think.',sub:'Explore tools picked for your workflow.'},{id:'02',title:'A video card',tag:'IN THE FLOW',desc:'A compact video placement sits beside the response without taking over the screen.',type:'video',brand:'STUDIO / 04',copy:'Ideas worth a closer look.',sub:'A 15-second sponsored preview.'},{id:'03',title:'A response companion',tag:'DURING + AFTER',desc:'A small sponsored card appears during a wait, followed by a relevant link after the response.',type:'chat',brand:'YOUR NEXT IDEA',copy:'Thinking in progress…',sub:'Sponsored · Learn more'}];
 const chosen=demo==='all'?demoData:demoData.filter(d=>d.id===demo);
 return <div className="site">
  <header className="nav"><a className="wordmark" href="#top"><img className="brand-logo" src="/logo.png" alt="Ads+" /></a><nav className={mobile?'navlinks open':'navlinks'}><a href="#how">How it works</a><a href="#earnings">Earnings</a><a href="#privacy">Privacy</a><a href="#faq">FAQ</a></nav><div className="navright"><a className="admin-link" href="https://user.adsplusprof.me">Install App <ArrowRight size={14}/></a><a className="nav-cta" href="#install">Get early access <ArrowRight size={14}/></a><button className="mobile-menu" aria-label="Menu" onClick={()=>setMobile(!mobile)}>{mobile?<X/>:<Menu/>}</button></div></header>
  <main id="top">
   <section className="hero wrap"><SonarBackground /><div className="hero-copy"><div className="eyebrow"><span className="live-dot"/> A BETTER WAY TO WAIT</div><h1>Your AI is thinking.<br/><span className="gradient-text">Make that time count.</span></h1><p className="hero-sub">A calmer, more considered way to bring sponsored recommendations into the AI experience — with transparent rewards and privacy at the centre.</p><div className="hero-actions"><a className="button primary" href="#install"><Chrome size={18}/> Add to Chrome <ArrowRight size={16}/></a><a className="button secondary" href="https://user.adsplusprof.me">Install User App <ArrowRight size={16}/></a></div><div className="fineprint"><ShieldCheck size={14}/> Clearly labelled placements · You stay in control</div><div className="platform-strip"><div className="platform-kicker">WORKS WHERE YOU ALREADY WAIT</div><div className="platform-pills"><span className="platform-pill"><span className="platform-symbol chatgpt-symbol">✳</span>ChatGPT</span><span className="platform-pill"><span className="platform-symbol claude-symbol">✳</span>Claude</span><span className="platform-pill"><span className="platform-symbol gemini-symbol">✦</span>Gemini</span></div><p className="platform-note">Illustrative compatibility targets · integrations are not live yet</p></div></div>
   <div className="hero-visual"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="ai-window"><div className="window-top"><div className="window-dots"><i/><i/><i/></div><span>AI WORKSPACE</span><span className="secure"><LockKeyhole size={12}/> PRIVATE DEMO</span></div><div className="conversation"><div className="user-bubble">Help me plan a better morning routine.</div><div className="assistant-line"><span className="ai-avatar cloud-avatar"><Cloud size={16}/></span><div><b>Assistant</b><p>A good routine starts with a few small habits you can actually keep…</p><div className="typing"><i/><i/><i/> <span>Thinking</span></div></div></div><div className="sponsor"><div className="sponsor-top"><span className="sponsor-label">SPONSORED</span><button onClick={()=>setMuted(!muted)} aria-label="Toggle sound"><AudioLines size={14}/><span>{muted?'Muted':'Sound on'}</span></button></div><div className="sponsor-body"><div className="brand-tile sponsored-brand-logo"><img src="/logo.png" alt="Ads+ logo" /></div><div><b>Make space for your best ideas.</b><p>A little tool to help your day flow.</p><span className="learn">Learn more <ArrowRight size={12}/></span></div></div></div><div className="response-foot"><span><Check size={13}/> Demo response complete</span><span>Example only</span></div></div></div><div className="floating-note note-top"><span className="note-icon"><EyeOff size={14}/></span><div><b>Privacy-first by design</b><small>Clear controls. No dark patterns.</small></div></div><div className="floating-note note-bottom"><span className="note-icon blue"><Wallet size={14}/></span><div><b>Rewards, made clear</b><small>Every component explained.</small></div></div></div>
   </section>
   <section className="section wrap compare sonar-compare">
    <SonarGrid className="sonar-compare-bg" interactive={true} pingEvery={2400} color="#aaa0ff" />
<Reveal><div className="eyebrow">01 — WHAT MAKES US DIFFERENT</div><h2>More clarity.<br/><span className="soft-text">Less guesswork.</span></h2><p className="compare-intro">A comparison should be backed by public terms, not a guess. Here is the format we can use once competitor rates are verified.</p></Reveal><Reveal><div className="compare-table"><div className="compare-row compare-header"><span>Platform</span><span>Published share</span><span>How it's shown</span></div><div className="compare-row"><div className="platform-name"><span className="blur-logo">AI</span><div><b>Other platform</b><small>Illustrative placeholder</small></div></div><strong className="other-rate">50% <span className="cross-line"/></strong><span className="compare-state">Verify public terms</span></div><div className="compare-row own"><div className="platform-name"><span className="own-logo"><img src="/logo.png" alt="Ads+ logo" className="comparison-brand-logo" /></span><div><b>Ads+</b><small>Component-level breakdown</small></div></div><strong className="own-rate">50% <em>base</em><br/><span>+10% <em>bonus</em></span><br/><span>+15% <em>bonus</em></span></strong><span className="compare-state verified"><Check size={13}/> Separate lines</span></div></div><p className="compare-legal">Competitor branding is intentionally obscured and the 50% figure is illustrative, not a verified claim about any named service. Replace this row only after checking current public terms.</p></Reveal></section>
   <section className="section wrap" id="demo"><Reveal><div className="section-head"><div><div className="eyebrow">02 — SEE IT IN ACTION</div><h2>Three ways to show up.<br/><span className="soft-text">One thoughtful experience.</span></h2></div><p>Explore each placement on its own, then see how the concepts sit together. These are illustrative UI examples, not live ad integrations.</p></div></Reveal><div className="demo-tabs" role="tablist"><button role="tab" aria-selected={demo==='01'} className={demo==='01'?'active':''} onClick={()=>setDemo('01')}>01 <span>Sponsored link</span></button><button role="tab" aria-selected={demo==='02'} className={demo==='02'?'active':''} onClick={()=>setDemo('02')}>02 <span>Video card</span></button><button role="tab" aria-selected={demo==='03'} className={demo==='03'?'active':''} onClick={()=>setDemo('03')}>03 <span>Response companion</span></button><button role="tab" aria-selected={demo==='all'} className={demo==='all'?'active':''} onClick={()=>setDemo('all')}>All three <Layers3 size={14}/></button></div><div className={`demo-grid ${demo!=='all'?'single':''}`}>{chosen.map((d,i)=><Reveal key={d.id} className="demo-reveal"><article className="demo-card"><div className="demo-card-head"><span className="number">{d.id}</span><span className="placement-tag">{d.tag}</span><span className="card-spacer"/><span className="tiny-dot"/></div><h3>{d.title}</h3><p className="demo-desc">{d.desc}</p><div className={`mock-ad ${d.type}`}><div className="mock-top"><span>{d.brand}</span><span className="ad-pill">Ad · Example</span></div>{d.type==='video'&&<div className="video-scene"><div className="scene-sun"/><div className="scene-hill hill-a"/><div className="scene-hill hill-b"/><button className="play" aria-label="Play example"><Play size={18} fill="currentColor"/></button><span className="duration">0:15</span></div>}{d.type==='chat'&&<div className="chat-progress"><span className="progress-shimmer"/><span className="progress-text">Preparing your response</span></div>}<div className="mock-copy"><b>{d.copy}</b><p>{d.sub}</p><button onClick={()=>setMuted(!muted)}>Learn more <ArrowRight size={13}/></button></div></div><div className="demo-card-foot"><span><Check size={13}/> Clearly labelled</span><span>{i===2?'During + after':'Non-intrusive format'}</span></div></article></Reveal>)}</div><div className="demo-disclaimer"><CircleHelp size={15}/> All examples are design concepts. Real placements require compatible integrations and user consent.</div></section>
   <section className="earnings-section" id="earnings"><div className="wrap earnings-layout"><Reveal><div className="eyebrow">03 — TRANSPARENT BY DEFAULT</div><h2>Know what you earn.<br/><span className="soft-text">Know where it comes from.</span></h2><p className="earn-intro">No mysterious points. No hidden arithmetic. See each part of the example separately, with terms that explain when it applies.</p><a className="text-link" href="#faq">How rewards work <ArrowRight size={15}/></a></Reveal><Reveal className="earnings-panel"><div className="panel-head"><div><span className="mini-label">USER REVENUE SHARE</span><h3>One clear share.</h3></div><span className="demo-badge">65%</span></div><div className="earn-line"><div className="earn-line-title"><span className="earn-icon"><Wallet size={16}/></span><div><b>User share</b><small>Of verified eligible ad revenue</small></div></div><strong>65%</strong></div><div className="earn-total-note"><LockKeyhole size={15}/><p>Rewards depend on verification and published eligibility and payout rules. This is a revenue share, not a guaranteed earning.</p></div></Reveal></div></section>   <section className="section privacy-section" id="privacy"><div className="wrap privacy-grid"><Reveal><div className="eyebrow">04 — YOUR TRUST MATTERS</div><h2>Useful by design.<br/><span className="soft-text">Respectful by default.</span></h2><p className="privacy-lead">A premium experience should never make privacy feel like a trade-off.</p></Reveal><div className="privacy-list"><Reveal><div className="privacy-item"><span><EyeOff size={18}/></span><div><h3>Clear, visible sponsorship</h3><p>Sponsored content is labelled so people can tell what is an ad and what is an answer.</p></div></div></Reveal><Reveal><div className="privacy-item"><span><LockKeyhole size={18}/></span><div><h3>Permissions with a purpose</h3><p>Ask only for permissions the extension genuinely needs, explain them before installation, and provide controls.</p></div></div></Reveal><Reveal><div className="privacy-item"><span><ShieldCheck size={18}/></span><div><h3>Transparent data practices</h3><p>Publish an accurate privacy policy, retention period, contact details, and a way to opt out before launch.</p></div></div></Reveal></div></div></section>
   
   <section className="section wrap faq-section" id="faq"><Reveal><div className="section-head"><div><div className="eyebrow">05 — GOOD QUESTIONS</div><h2>Before you get started.</h2></div><p>Clear answers now make for better trust later.</p></div></Reveal><div className="faq-list">{faqs.map(([q,a],i)=><Reveal key={q}><div className={`faq-item ${faq===i?'expanded':''}`}><button onClick={()=>setFaq(faq===i?-1:i)} aria-expanded={faq===i}><span className="faq-question"><span className="faq-number">Q{i + 1}</span><span>{q}</span></span><ChevronDown size={18}/></button>{faq===i&&<p>{a}</p>}</div></Reveal>)}</div></section>
   <PublicFeedback />
  </main>
  <footer className="footer"><div className="wrap"><div className="footer-main"><div><a className="wordmark" href="#top"><img className="brand-logo" src="/logo.png" alt="Ads+" /></a><p>A more thoughtful way to bring rewards into AI.</p></div><div className="footer-links"><a href="#how" onClick={e=>{e.preventDefault();document.querySelector('#demo').scrollIntoView({behavior:'smooth'})}}>How it works</a><a href="#privacy">Privacy</a><a href="#faq">FAQ</a><button onClick={()=>setAdmin(true)}>Admin demo</button></div></div><div className="footer-bottom"><span>© 2026 Ads+. All rights reserved.</span><span>Prototype concept · Not affiliated with Apple or any AI provider.</span><div><a href="#privacy">Privacy</a><a href="#faq">Terms & FAQ</a></div></div></div></footer>
  {admin&&<div className="modal-backdrop" onClick={()=>setAdmin(false)}><div className="admin-modal" onClick={e=>e.stopPropagation()}><div className="admin-top"><div><span className="mini-label">ADS+</span><h2>Creator dashboard</h2></div><button className="close-modal" onClick={()=>setAdmin(false)} aria-label="Close"><X/></button></div><div className="admin-warning"><ShieldCheck size={17}/><span>Demo mode — sample data only. No money can be withdrawn.</span></div><div className="wallet-card"><span>AVAILABLE BALANCE</span><strong>₹1,240.00</strong><small>Sample balance · Not real earnings</small><button onClick={()=>alert('Withdrawals are disabled in this demo. Connect a secure payout backend before enabling.')}><Wallet size={15}/> Request withdrawal</button></div><div className="admin-stats"><div><span>Estimated earnings</span><b>₹1,580.00</b></div><div><span>Pending</span><b>₹340.00</b></div></div><div className="transactions"><h3>Recent activity</h3><div><span className="transaction-icon"><Check size={15}/></span><span><b>Sponsored placement</b><small>Today · Sample transaction</small></span><strong>+₹120.00</strong></div><div><span className="transaction-icon"><Clock3 size={15}/></span><span><b>Reward pending review</b><small>Yesterday · Sample transaction</small></span><strong>+₹85.00</strong></div><div><span className="transaction-icon"><CreditCard size={15}/></span><span><b>Withdrawal history</b><small>No real payout records connected</small></span><strong>—</strong></div></div><p className="admin-footnote">A production dashboard needs sign-in, server-side permissions, an auditable ledger, fraud checks, and a verified payout provider.</p></div></div>}
 </div>
}

createRoot(document.getElementById('root')).render(<App/>);
