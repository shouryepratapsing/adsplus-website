import React, {useState} from 'react';
import {createRoot} from 'react-dom/client';
import {ArrowRight, Menu, X, ShieldCheck} from 'lucide-react';
import './styles.css';
function App(){
 const [menuOpen,setMenuOpen]=useState(false);
 const closeMenu=()=>setMenuOpen(false);
 const extension='https://github.com/shouryepratapsing/adsplus-extension-v5';
 const download='https://github.com/shouryepratapsing/adsplus-extension-v5/archive/refs/heads/main.zip';
 return <div className="site" id="top">
  <header className="site-header"><div className="wrap nav">
   <a className="brand" href="#top" aria-label="Ads+ home"><img src="/logo.png" alt="Ads+"/></a>
   <nav className={menuOpen?'nav-links open':'nav-links'} aria-label="Main navigation">
    <a href="#format" onClick={closeMenu}>Ad format</a><a href="#share" onClick={closeMenu}>Revenue share</a><a href="#how" onClick={closeMenu}>How it works</a>
   </nav>
   <div className="nav-actions"><a className="nav-button" href={extension}>Explore Ads+ <ArrowRight size={15}/></a><button className="menu-toggle" aria-label={menuOpen?'Close menu':'Open menu'} onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X size={21}/>:<Menu size={21}/>}</button></div>
  </div></header>
  <main>
   <section className="hero wrap">
    <div className="eyebrow">A more thoughtful AI experience</div>
    <h1>One useful link.<br/><span>Not another ad wall.</span></h1>
    <p className="hero-copy">Ads+ is building a lighter sponsored-link experience around the AI tools you already use. Clearly labelled, easy to understand, and designed to stay out of the way.</p>
    <div className="hero-actions"><a className="button primary" href={download}>Get the extension <ArrowRight size={16}/></a><a className="button quiet" href="#how">See how it works <span aria-hidden="true">↓</span></a></div>
    <p className="fineprint"><ShieldCheck size={14}/> Sponsored content stays clearly labelled.</p>
   </section>
   <section className="section" id="format"><div className="wrap">
    <div className="section-label">01 / The format</div><h2>Just a sponsored link.<br/><span>For now.</span></h2>
    <p className="section-copy">One concise text recommendation. No video placements, no image ad cards, and no stacked promotional formats.</p>
    <div className="link-preview"><div className="sponsored-tag"><i/> Sponsored link</div><div className="link-content"><h3>A relevant link, when it belongs.</h3><p>A clear sponsor label, a short description, and one direct destination.</p></div><a className="text-link" href={extension}>Learn more <ArrowRight size={15}/></a></div>
    <p className="section-note">Placement preview only. Actual delivery depends on the supported extension release and eligible campaigns.</p>
   </div></section>
   <section className="section share-section" id="share"><div className="wrap share-layout">
    <div className="share-intro"><div className="section-label">02 / Transparent rewards</div><h2>The bigger share<br/>goes to <span>you.</span></h2><div className="share-value">65<span>%</span></div><p className="share-caption">of verified eligible ad revenue is allocated to users.</p></div>
    <div className="share-breakdown"><div className="share-row"><span>User reward share</span><strong>65%</strong></div><div className="share-row"><span>Ads+ platform share</span><strong>35%</strong></div><p className="section-note">Rewards are based on verified eligible revenue—not a guaranteed daily earning or fixed amount per impression. Validation, eligibility and payout rules apply.</p></div>
   </div></section>
   <section className="section" id="how"><div className="wrap">
    <div className="section-label">03 / How it works</div><h2>Simple by design.</h2><p className="section-copy">A straightforward experience from sponsored link to verified reward.</p>
    <div className="steps"><div className="step"><span>01</span><div><h3>Use your AI</h3><p>Keep working in supported AI experiences as usual.</p></div></div><div className="step"><span>02</span><div><h3>See one link</h3><p>An eligible, clearly labelled sponsored link may appear.</p></div></div><div className="step"><span>03</span><div><h3>Verify rewards</h3><p>Eligible activity is verified before it is counted.</p></div></div></div>
   </div></section>
   <section className="final-section"><div className="wrap final-inner"><div className="section-label">04 / Explore Ads+</div><h2>Keep the useful.<br/><span>Skip the clutter.</span></h2><p className="section-copy">Check the extension source and latest setup instructions.</p><a className="button primary" href={extension}>View Ads+ on GitHub <ArrowRight size={16}/></a></div></section>
  </main>
  <footer className="site-footer"><div className="wrap footer-inner"><a className="brand footer-brand" href="#top"><img src="/logo.png" alt="Ads+"/></a><p>Link-first. Clearly labelled. Built with intention.</p><div className="footer-links"><a href={extension}>Extension</a><a href="https://adsplusprof.me/">Ads+ home</a></div></div></footer>
 </div>
}
createRoot(document.getElementById('root')).render(<App/>);
