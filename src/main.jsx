import React, {useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {Cloud, ArrowRight, Check, ChevronDown, CircleHelp, Chrome, Clock3, CreditCard, EyeOff, LockKeyhole, Menu, ShieldCheck, Wallet, X} from 'lucide-react';
import './styles.css';
import { SonarGrid } from './components/ui/sonar-grid';

const faqs = [
  ['How does Ads+ work?', 'Ads+ is designed around clearly labelled sponsored links. Eligible placements depend on compatible integrations, user consent, feature availability and an active approved campaign. Public ad delivery is not enabled yet.'],
  ['Does it read or save my AI conversations?', 'Ads+ is designed not to read, store or inspect the text of your AI prompts or AI responses. The extension may detect supported website surfaces and sponsored-placement visibility for eligibility and impression verification. Read the Privacy Policy for details.'],
  ['How are rewards calculated?', 'Where the reward programme is enabled, users are allocated 65% of verified eligible ad revenue, subject to integer-paise rounding, account eligibility and published verification and hold rules. Earnings are not guaranteed.'],
  ['Can I withdraw money now?', 'Public payout operations are not open yet. A reward must be verified, linked to an eligible account and pass the 30-day hold and applicable payout checks before it can become available.'],
  ['Is the browser extension available?', 'Ads+ v5.0.0 has a public Firefox add-on listing on Mozilla Add-ons. Production ad delivery and payouts are not enabled yet. Chrome Web Store availability has not been verified. Check the official Firefox listing for current install options.'],
  ['Can I advertise with Ads+?', 'You can open Advertiser Studio and sign in with Google. An Ads+ administrator must first provision your verified email as an advertiser. Campaign requests remain drafts and sponsored links remain paused until admin review and budget confirmation.']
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
 const [faq,setFaq]=useState(0),[mobile,setMobile]=useState(false);
 return <div className="site">
  <header className="nav"><a className="wordmark" href="#top"><img className="brand-logo" src="/logo.png" alt="Ads+" /></a><nav className={mobile?'navlinks open':'navlinks'}><a href="#how-it-works">How it works</a><a href="#earnings">Earnings</a><a href="#privacy">Privacy</a><a href="https://advertiser.adsplusprof.me">Advertisers</a><a href="#faq">FAQ</a></nav><div className="navright"><a className="admin-link" href="https://user.adsplusprof.me">User Dashboard <ArrowRight size={14}/></a><a className="nav-cta" href="https://github.com/shouryepratapsing/adsplus-extension-v5" target="_blank" rel="noopener noreferrer">Extension updates <ArrowRight size={14}/></a><button className="mobile-menu" aria-label="Menu" onClick={()=>setMobile(!mobile)}>{mobile?<X/>:<Menu/>}</button></div></header>
  <main id="top">
   <section className="hero wrap"><SonarBackground /><div className="hero-copy"><div className="eyebrow"><span className="live-dot"/> A BETTER WAY TO WAIT</div><h1>Earn rewards while AI thinks.<br/><span className="gradient-text">Ads+ for ChatGPT, Claude & Gemini.</span></h1><p className="hero-sub">Ads+ is developing a browser extension for ChatGPT, Claude and Gemini. It is designed to show a clearly labelled sponsored link while an AI answer is generating. When the rewards programme launches, eligible users are intended to receive 65% of verified eligible ad revenue. Public ad delivery and payouts are not open yet.</p><div className="hero-actions"><a className="button primary" href="https://github.com/shouryepratapsing/adsplus-extension-v5" target="_blank" rel="noopener noreferrer"><Chrome size={18}/> Extension details <ArrowRight size={16}/></a><a className="button secondary" href="https://user.adsplusprof.me">Open User Dashboard <ArrowRight size={16}/></a></div><div className="fineprint"><ShieldCheck size={14}/> Clearly labelled placements · You stay in control</div><div className="platform-strip"><div className="platform-kicker">WORKS WHERE YOU ALREADY WAIT</div><div className="platform-pills"><span className="platform-pill"><span className="platform-symbol chatgpt-symbol">✳</span>ChatGPT</span><span className="platform-pill"><span className="platform-symbol claude-symbol">✳</span>Claude</span><span className="platform-pill"><span className="platform-symbol gemini-symbol">✦</span>Gemini</span></div><p className="platform-note">Target platforms · public ad delivery is not enabled yet</p></div></div>
   <div className="hero-visual"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="ai-window"><div className="window-top"><div className="window-dots"><i/><i/><i/></div><span>AI WORKSPACE PREVIEW</span><span className="secure"><LockKeyhole size={12}/> PRIVATE DEMO</span></div><div className="conversation"><div className="user-bubble">Help me plan a better morning routine.</div><div className="assistant-line"><span className="ai-avatar cloud-avatar"><Cloud size={16}/></span><div><b>Assistant</b><p>A good routine starts with a few small habits you can actually keep…</p><div className="typing"><i/><i/><i/> <span>Thinking</span></div></div></div></div></div><div className="floating-note note-top"><span className="note-icon"><EyeOff size={14}/></span><div><b>Privacy-first by design</b><small>Clear controls. No dark patterns.</small></div></div><div className="floating-note note-bottom"><span className="note-icon blue"><Wallet size={14}/></span><div><b>Rewards, made clear</b><small>Your share and eligibility, explained.</small></div></div></div>
   </section>
   <section className="section wrap faq-section" id="how-it-works">
    <Reveal>
     <div className="eyebrow">HOW ADS+ WORKS</div>
     <h2>How to earn rewards while AI thinks</h2>
     <p>Ads+ is an AI browser extension project built around one simple idea: make the time people already spend waiting for ChatGPT, Claude and Gemini to generate an answer more useful. Instead of changing an AI response, Ads+ is designed to place a separate, clearly labelled sponsored link alongside the waiting experience.</p>
     <h3>Sponsored links during AI response generation</h3>
     <p>When a supported AI assistant is generating a response, an eligible campaign may provide a short sponsored link. The ad is separate from the AI answer and must be clearly identified as sponsored. Ads+ is designed not to use the text of your prompts or AI responses for ad targeting.</p>
     <h3>A 65% share of verified eligible ad revenue</h3>
     <p>When the user rewards programme is enabled, the intended allocation is 65% of verified eligible ad revenue to the user and 35% to the platform. Rewards are subject to verification, account eligibility and a 30-day hold. Earnings are not guaranteed. Public ad delivery and payouts are not open yet.</p>
     <h3>Built for ChatGPT, Claude and Gemini</h3>
     <p>These are Ads+ target platforms. Compatibility depends on the released extension version, supported browser and platform changes. The Firefox add-on has a public Mozilla Add-ons listing; production ad delivery and payouts are not enabled yet. Chrome Web Store availability has not been verified.</p>
     <p className="guide-link">Read the <a href="/earn-while-ai-thinks/">complete guide to earning rewards while AI thinks</a>.</p>
     <h3>For advertisers</h3>
     <p>Businesses can use <a href="https://advertiser.adsplusprof.me">Ads+ Advertiser Studio</a> to access advertiser tools when eligible access is available. Campaigns and sponsored links require review and approval before delivery.</p>
    </Reveal>
   </section>
   <section className="section wrap faq-section" id="revenue-model">
    <Reveal><div className="section-head"><div><div className="eyebrow">01 — A CLEAR REVENUE MODEL</div><h2>A transparent share.<br/><span className="soft-text">No earnings promises.</span></h2></div><p>When the rewards programme is enabled, the intended allocation is 65% of verified eligible ad revenue to users and 35% to the platform. This is a revenue-share rule, not a fixed payment for every prompt or AI response.</p></div></Reveal>
    <div className="faq-list">
      <Reveal><div className="faq-item"><div><h3>65% intended user share</h3><p>Eligible users are intended to receive 65% of verified eligible ad revenue, subject to published account, verification and payout rules.</p></div></div></Reveal>
      <Reveal><div className="faq-item"><div><h3>Verified impressions only</h3><p>A prompt, waiting period or AI response does not automatically qualify. Only eligible sponsored placements that pass verification can contribute to rewards.</p></div></div></Reveal>
      <Reveal><div className="faq-item"><div><h3>Clear launch status</h3><p>Public ad delivery and payouts are not open yet. Rewards are not guaranteed and an applicable 30-day hold and payout checks will apply.</p></div></div></Reveal>
    </div>
  </section>
   <section className="earnings-section" id="earnings"><div className="wrap earnings-layout"><Reveal><div className="eyebrow">02 — TRANSPARENT BY DEFAULT</div><h2>Know what you earn.<br/><span className="soft-text">Know where it comes from.</span></h2><p className="earn-intro">No mysterious points. No hidden arithmetic. Your share is 65% of verified eligible ad revenue, with published rules explaining verification, holding, and payouts.</p><a className="text-link" href="#faq">How rewards work <ArrowRight size={15}/></a></Reveal><Reveal className="earnings-panel"><div className="panel-head"><div><span className="mini-label">USER REVENUE SHARE</span><h3>One clear share.</h3></div><span className="demo-badge">65%</span></div><div className="earn-line"><div className="earn-line-title"><span className="earn-icon"><Wallet size={16}/></span><div><b>User share</b><small>Of verified eligible ad revenue</small></div></div><strong>65%</strong></div><div className="earn-total-note"><LockKeyhole size={15}/><p>Rewards depend on verification and published eligibility and payout rules. This is a revenue share, not a guaranteed earning.</p></div></Reveal></div></section>   <section className="section privacy-section" id="privacy"><div className="wrap privacy-grid"><Reveal><div className="eyebrow">03 — YOUR TRUST MATTERS</div><h2>Useful by design.<br/><span className="soft-text">Respectful by default.</span></h2><p className="privacy-lead">A premium experience should never make privacy feel like a trade-off.</p></Reveal><div className="privacy-list"><Reveal><div className="privacy-item"><span><EyeOff size={18}/></span><div><h3>Clear, visible sponsorship</h3><p>Sponsored content is labelled so people can tell what is an ad and what is an answer.</p></div></div></Reveal><Reveal><div className="privacy-item"><span><LockKeyhole size={18}/></span><div><h3>Permissions with a purpose</h3><p>Ask only for permissions the extension genuinely needs, explain them before installation, and provide controls.</p></div></div></Reveal><Reveal><div className="privacy-item"><span><ShieldCheck size={18}/></span><div><h3>Transparent data practices</h3><p>Read how Ads+ handles account, device, feedback and reward information in our <a href="/privacy.html">Privacy Policy</a>.</p></div></div></Reveal></div></div></section>
   
   <section className="section wrap faq-section" id="faq"><Reveal><div className="section-head"><div><div className="eyebrow">04 — GOOD QUESTIONS</div><h2>Before you get started.</h2></div><p>Clear answers now make for better trust later.</p></div></Reveal><div className="faq-list">{faqs.map(([q,a],i)=><Reveal key={q}><div className={`faq-item ${faq===i?'expanded':''}`}><button onClick={()=>setFaq(faq===i?-1:i)} aria-expanded={faq===i}><span className="faq-question"><span className="faq-number">Q{i + 1}</span><span>{q}</span></span><ChevronDown size={18}/></button>{faq===i&&<p>{a}</p>}</div></Reveal>)}</div></section>
   <section className="section wrap faq-section" id="guides">
    <Reveal><div className="section-head"><div><div className="eyebrow">05 — ADS+ KNOWLEDGE HUB</div><h2>Explore AI advertising and rewards.</h2></div><p>Understand the category, the extension and the advertiser workflow through practical Ads+ guides.</p></div></Reveal>
    <div className="faq-list">
      <Reveal><div className="faq-item"><h3><a href="/ai-advertising/">AI advertising explained</a></h3><p>Understand sponsored placements in AI experiences, disclosure and privacy.</p></div></Reveal>
      <Reveal><div className="faq-item"><h3><a href="/ai-browser-extension/">AI browser extension for ChatGPT, Claude and Gemini</a></h3><p>Learn how the Ads+ extension is designed to work and its current release status.</p></div></Reveal>
      <Reveal><div className="faq-item"><h3><a href="/earn-while-ai-thinks/">Earn while AI thinks</a></h3><p>Read how eligible sponsored impressions and the intended user rewards model work.</p></div></Reveal>
      <Reveal><div className="faq-item"><h3><a href="/advertise-on-ai-platforms/">Advertise on AI platforms</a></h3><p>Explore the Ads+ advertiser workflow for businesses and campaign review.</p></div></Reveal>
    </div>
   </section>
   <PublicFeedback />
  </main>
  <footer className="footer"><div className="wrap"><div className="footer-main"><div><a className="wordmark" href="#top"><img className="brand-logo" src="/logo.png" alt="Ads+" /></a><p>A more thoughtful way to bring rewards into AI.</p></div><div className="footer-links"><a href="#earnings">Earnings</a><a href="/ai-advertising/">AI advertising</a><a href="/ai-browser-extension/">AI extension</a><a href="/earn-while-ai-thinks/">User rewards guide</a><a href="/advertise-on-ai-platforms/">Advertiser guide</a><a href="/privacy.html">Privacy Policy</a><a href="/terms.html">Terms of Service</a><a href="https://user.adsplusprof.me">User Dashboard</a><a href="https://advertiser.adsplusprof.me">Advertiser Studio</a><a href="#faq">FAQ</a></div></div><div className="footer-bottom"><span>© 2026 Ads+. All rights reserved.</span><span>Prototype concept · Not affiliated with Apple or any AI provider.</span><div><a href="/privacy.html">Privacy</a><a href="/terms.html">Terms</a></div></div></div></footer>
  
 </div>
}

createRoot(document.getElementById('root')).render(<App/>);
