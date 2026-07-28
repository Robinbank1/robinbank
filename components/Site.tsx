"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown, Copy, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const ease = [0.16, 1, 0.3, 1] as const;
const nav = [
  { label: "Platform", href: "#products" },
  { label: "Onyx", href: "#onyx" },
  { label: "Developers", href: "#developers" },
  { label: "Company", href: "#company" },
];

function Brand({ invert = false }: { invert?: boolean }) {
  return <a href="#top" className={`brand ${invert ? "brand-invert" : ""}`}><img className="brand-logo" src="/robinbank-logo.png" alt=""/><span>ROBINBANK</span></a>;
}

function Header() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><div className="header-inner"><Brand />
    <nav className="desktop-nav">{nav.map(item => <a href={item.href} key={item.label}>{item.label}<ChevronDown size={11}/></a>)}</nav>
    <div className="header-actions"><a href="/login">Log in</a><a className="x-social-link" href="https://x.com/Roblnbank" target="_blank" rel="noopener noreferrer" aria-label="Follow ROBINBANK on X">𝕏</a></div>
    <button className="menu-button" onClick={() => setOpen(v => !v)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
  </div><AnimatePresence>{open && <motion.div className="mobile-nav" initial={{height:0}} animate={{height:"auto"}} exit={{height:0}}><div>{nav.map(item => <a href={item.href} onClick={()=>setOpen(false)} key={item.label}>{item.label}</a>)}<a className="x-social-link mobile-x-link" href="https://x.com/Roblnbank" target="_blank" rel="noopener noreferrer" aria-label="Follow ROBINBANK on X">𝕏</a></div></motion.div>}</AnimatePresence></header>;
}

function CurvedBlueprint() {
  const ribs = Array.from({ length: 28 }, (_, i) => i);
  const floors = Array.from({ length: 10 }, (_, i) => i);
  return <svg viewBox="0 0 1600 920" fill="none" className="curve-blueprint" aria-hidden="true">
    <g stroke="currentColor" strokeWidth="1.05" vectorEffect="non-scaling-stroke">
      {floors.map((f) => <motion.path key={f} d={`M${80-f*13} ${830-f*44} C${390-f*8} ${630-f*38}, ${760-f*4} ${330-f*24}, ${1530-f*9} ${92+f*12}`} initial={{pathLength:0,opacity:0}} animate={{pathLength:1,opacity:.78}} transition={{duration:2.1,delay:f*.035,ease}}/>)}
      {ribs.map((r) => { const x=145+r*47; const y=790-r*20.5; return <motion.g key={r} initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.25+r*.018}}><path d={`M${x} ${y}L${x+64} ${y-260}`} /><path d={`M${x+13} ${y-8}L${x+77} ${y-268}`} opacity=".36"/><path d={`M${x+4} ${y-54}L${x+68} ${y-312}`} opacity=".2"/></motion.g>})}
      <motion.path d="M61 852C420 601 796 264 1550 42" initial={{pathLength:0}} animate={{pathLength:1}} transition={{duration:2.4,ease}}/>
      <motion.path d="M102 888C490 640 878 329 1580 125" initial={{pathLength:0}} animate={{pathLength:1}} transition={{duration:2.55,delay:.12,ease}}/>
    </g>
  </svg>;
}


function HeroRing() {
  const rings = Array.from({ length: 8 }, (_, i) => i);
  const bars = Array.from({ length: 56 }, (_, i) => i);

  return (
    <svg viewBox="0 0 1000 1000" fill="none" className="hero-ring-svg" aria-hidden="true">
      <g stroke="currentColor" vectorEffect="non-scaling-stroke">
        {rings.map((i) => (
          <motion.circle
            key={`ring-${i}`}
            cx="500"
            cy="500"
            r={255 + i * 12.5}
            strokeWidth={i === 0 || i === rings.length - 1 ? 1.15 : 0.7}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: i === 0 || i === rings.length - 1 ? 0.94 : 0.46 }}
            transition={{ duration: 0.55, delay: 0.34 + i * 0.018, ease }}
          />
        ))}

        {bars.map((_, i) => {
          const angle = (360 / bars.length) * i;
          const strong = i % 7 === 0;
          return (
            <motion.path
              key={`bar-${i}`}
              d="M500 154 L500 238"
              strokeWidth={strong ? 1.15 : 0.58}
              transform={`rotate(${angle} 500 500)`}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: strong ? 0.72 : 0.31 }}
              transition={{ duration: 0.34, delay: 0.48 + i * 0.0045, ease }}
            />
          );
        })}

        <motion.circle
          cx="500"
          cy="500"
          r="367"
          strokeWidth="0.55"
          strokeDasharray="3 8"
          initial={{ opacity: 0, rotate: 0 }}
          animate={{ opacity: 0.42, rotate: 10 }}
          transition={{ opacity: { duration: 0.25, delay: 0.62 }, rotate: { duration: 3.1, ease } }}
          style={{ transformOrigin: "500px 500px" }}
        />
      </g>
    </svg>
  );
}

function HeroTitle({ introDone, style }: { introDone: boolean; style: Record<string, unknown> }) {
  const lines = [
    { text: "THE", className: "" },
    { text: "INFRASTRUCTURE BANK", className: "" },
    { text: "FOR DIGITAL DOLLARS", className: "offset" },
  ];

  return (
    <motion.h1 style={introDone ? style : undefined}>
      {lines.map((line, i) => (
        <span className={`hero-title-mask ${line.className}`} key={line.text}>
          <motion.span
            className="hero-title-line"
            initial={{ y: "115%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 0.58, delay: 1.55 + i * 0.12, ease }}
          >
            {line.text}{i === 2 && <sup>*</sup>}
          </motion.span>
        </span>
      ))}
    </motion.h1>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [introDone, setIntroDone] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 78, damping: 29, mass: 0.24 });

  useEffect(() => {
    const timer = window.setTimeout(() => setIntroDone(true), 3550);
    return () => window.clearTimeout(timer);
  }, []);

  // These starting values intentionally match the final intro keyframe so the
  // animation hands off to scroll without a visible jump.
  const scrollRingX = useTransform(p, [0, .2, .48, .72], ["35%", "39%", "54%", "77%"]);
  const scrollRingY = useTransform(p, [0, .2, .48, .72], ["12%", "13%", "17%", "24%"]);
  const scrollRingScale = useTransform(p, [0, .2, .48, .72], [2.48, 2.58, 3.05, 3.8]);
  const scrollRingRotate = useTransform(p, [0, .72], [5, 13]);
  const scrollRingOpacity = useTransform(p, [0, .58, .8], [1, 1, 0]);

  const titleY = useTransform(p, [0, .5, .72], [0, -12, -175]);
  const titleX = useTransform(p, [0, .5, .72], [0, -8, -90]);
  const titleOpacity = useTransform(p, [0, .55, .76], [1, 1, 0]);
  const detailsOpacity = useTransform(p, [0, .3, .53], [1, 1, 0]);
  const wash = useTransform(p, [.56, .8], [0, 1]);

  return (
    <section ref={ref} id="top" className="hero-scroll">
      <div className="hero-sticky">
        <motion.div
          className="hero-ring-stage"
          initial={{ opacity: 0, scale: .72, x: "0%", y: "0%", rotate: 0 }}
          animate={{
            opacity: [0, 0, 1, 1, 1],
            scale: [.72, .72, 1, 1, 2.48],
            x: ["0%", "0%", "0%", "0%", "35%"],
            y: ["0%", "0%", "0%", "0%", "12%"],
            rotate: [0, 0, 0, 0, 5]
          }}
          transition={{
            duration: 3.45,
            times: [0, .075, .18, .58, 1],
            ease
          }}
          style={introDone ? {
            x: scrollRingX,
            y: scrollRingY,
            scale: scrollRingScale,
            rotate: scrollRingRotate,
            opacity: scrollRingOpacity
          } : undefined}
        >
          <HeroRing />
        </motion.div>

        <motion.div className="hero-wash" style={{ opacity: wash }} />
        <div className="hero-noise" />

        <div className="hero-content">
          <HeroTitle
            introDone={introDone}
            style={{ x: titleX, y: titleY, opacity: titleOpacity, transformOrigin: "35% 20%" }}
          />

          <motion.div
            className="hero-bottom"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .48, delay: 3.06, ease }}
            style={introDone ? { opacity: detailsOpacity } : undefined}
          >
            <p>Modern financial infrastructure for businesses building with programmable money.</p>
            <a href="#products">Scroll to explore <ArrowRight size={16} /></a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const groups=[["Programmable Accounts","Digital Dollar Accounts"],["Global Payments","Stablecoin Transfers","Real-Time Settlement"],["Liquidity Management","Treasury Automation","Capital Operations"]];
function ProductMap(){return <section id="products" className="product-map"><div className="shell"><motion.h2 initial={{opacity:0,y:80}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.25}} transition={{duration:1,ease}}>ONE PLATFORM.<br/>EVERY FINANCIAL OPERATION.</motion.h2><div className="product-columns">{groups.map((items,i)=><motion.div className="product-column" key={i} initial={{opacity:0,y:45}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.35}} transition={{duration:.8,delay:i*.11,ease}}>{items.map(x=><a href="#architecture" key={x}><span className="dot"/>{x}<ArrowRight size={13}/></a>)}</motion.div>)}</div></div></section>}

function BuildingBlueprint(){return <svg viewBox="0 0 1000 740" fill="none" className="building-svg"><g stroke="currentColor" strokeWidth="1.15" vectorEffect="non-scaling-stroke"><path d="M84 629H922M128 596H885M170 564H844"/><path d="M214 564V294H806V564M178 294L510 91L841 294M220 294L510 126L797 294"/><path d="M250 326H769M274 357H746"/>{[300,374,448,522,596,670,744].map(x=><g key={x}><path d={`M${x} 357V540`}/><path d={`M${x-18} 357H${x+18}M${x-22} 540H${x+22}`}/></g>)}<path d="M212 595L165 629M807 595L855 629"/><path d="M510 91V36M490 56H530"/></g></svg>}
function Rotunda(){return <svg viewBox="0 0 620 780" fill="none" className="rotunda-svg"><g stroke="currentColor" strokeWidth="1.25"><ellipse cx="310" cy="132" rx="181" ry="48"/><ellipse cx="310" cy="161" rx="204" ry="57"/><path d="M106 161L132 221H489L514 161M132 221H489M157 248H465"/>{[170,215,260,305,350,395,440].map(x=><g key={x}><path d={`M${x} 248V598`}/><ellipse cx={x} cy="267" rx="18" ry="8"/><path d={`M${x-17} 598H${x+17}`}/></g>)}<path d="M126 598H494L526 646H94L126 598ZM76 680H544M110 646H510"/><ellipse cx="310" cy="132" rx="125" ry="28"/><ellipse cx="310" cy="132" rx="68" ry="15"/></g></svg>}

function ArchitectureSequence(){
  const ref=useRef<HTMLElement>(null); const {scrollYProgress}=useScroll({target:ref,offset:["start start","end end"]}); const p=useSpring(scrollYProgress,{stiffness:65,damping:24,mass:.3});
  const buildingX=useTransform(p,[0,.24,.48],["-72%","-8%","16%"]); const buildingY=useTransform(p,[0,.48],[120,-60]); const buildingScale=useTransform(p,[0,.48],[1.15,.72]); const buildingOpacity=useTransform(p,[.42,.56],[1,0]);
  const copyOpacity=useTransform(p,[.08,.2,.4,.5],[0,1,1,0]); const dark=useTransform(p,[.48,.59],[0,1]); const rotScale=useTransform(p,[.55,.74,1],[.42,.88,1.18]); const rotY=useTransform(p,[.55,1],[180,-80]); const rotRotate=useTransform(p,[.55,1],[-10,9]); const rotOpacity=useTransform(p,[.53,.64,.94,1],[0,1,1,0]);
  return <section ref={ref} id="architecture" className="architecture-scroll"><div className="architecture-sticky"><motion.div className="architecture-dark" style={{opacity:dark}}/><div className="architecture-grid"/>
    <motion.div className="architecture-building" style={{x:buildingX,y:buildingY,scale:buildingScale,opacity:buildingOpacity}}><BuildingBlueprint/></motion.div>
    <motion.div className="architecture-copy" style={{opacity:copyOpacity}}><h2>Banking wasn't designed for software.</h2><p>Traditional systems depend on cut-off times, manual operations, and disconnected financial networks. robinbank is designed to operate continuously.</p></motion.div>
    <motion.div className="rotunda-wrap" style={{scale:rotScale,y:rotY,rotate:rotRotate,opacity:rotOpacity}}><Rotunda/></motion.div>
  </div></section>
}

function Onyx(){const ref=useRef<HTMLElement>(null);const {scrollYProgress}=useScroll({target:ref,offset:["start end","end start"]});const artX=useTransform(scrollYProgress,[0,1],[-120,100]);const artY=useTransform(scrollYProgress,[0,1],[120,-80]);return <section ref={ref} id="onyx" className="marble"><div className="shell marble-grid"><motion.h2 initial={{opacity:0,y:55}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:1,ease}}>BUILT ON<br/><span>ONYX</span></motion.h2><motion.div className="marble-copy" initial={{opacity:0,y:35}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.9,delay:.12,ease}}><p>Onyx is the proprietary financial infrastructure platform behind robinbank. It powers programmable accounts, payments, treasury, settlement, and compliance through one unified engine.</p><div className="onyx-points"><div><strong>Always Available</strong><span>24/7 infrastructure.</span></div><div><strong>Programmable</strong><span>Automate every workflow.</span></div><div><strong>Unified</strong><span>One engine for all products.</span></div><div><strong>Built to Scale</strong><span>Enterprise-ready architecture.</span></div></div><a className="button dark" href="/login">Get started <ArrowRight size={15}/></a></motion.div><motion.div className="marble-art" style={{x:artX,y:artY}}><BuildingBlueprint/></motion.div></div></section>}

function Developers(){const code=`const transfer = await onyx.transfers.create({\n  amount: "250000.00",\n  currency: "USD",\n  destination: "acc_7d9f32"\n});`;const [copied,setCopied]=useState(false);const ref=useRef<HTMLElement>(null);const {scrollYProgress}=useScroll({target:ref,offset:["start end","end start"]});const cardY=useTransform(scrollYProgress,[0,.55,1],[150,0,-70]);const cardRotate=useTransform(scrollYProgress,[0,.55,1],[4,0,-2]);return <section ref={ref} id="developers" className="developers"><div className="shell developer-grid"><motion.div initial={{opacity:0,y:45}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.3}} transition={{duration:.9,ease}}><h2>Build faster. Integrate once.</h2><p className="body-copy">Launch financial products with modern APIs, typed SDKs, real-time account events, and event-driven webhooks powered by Onyx. Modern financial products should not require months of integration.</p><a href="#contact">Read documentation <ArrowRight size={15}/></a></motion.div><motion.div className="code-card" style={{y:cardY,rotate:cardRotate}}><div className="code-head"><span>transfer.ts</span><button onClick={async()=>{await navigator.clipboard.writeText(code);setCopied(true);setTimeout(()=>setCopied(false),1200)}}><Copy size={14}/>{copied?"Copied":"Copy"}</button></div><pre><code>{code}</code></pre></motion.div></div></section>}

function DarkBank(){const ref=useRef<HTMLElement>(null);const {scrollYProgress}=useScroll({target:ref,offset:["start start","end end"]});const p=useSpring(scrollYProgress,{stiffness:70,damping:25});const bankX=useTransform(p,[0,1],[140,-30]);const bankY=useTransform(p,[0,1],[90,-30]);const bankScale=useTransform(p,[0,1],[.72,1.08]);const titleY=useTransform(p,[0,1],[80,-70]);return <section ref={ref} className="dark-bank-scroll"><div className="dark-bank-sticky"><div className="dark-grid"/><div className="shell dark-bank-inner"><motion.div style={{y:titleY}}><h2>BANKING AT THE<br/>SPEED OF SOFTWARE.</h2></motion.div><motion.div className="dark-rotunda" style={{x:bankX,y:bankY,scale:bankScale}}><Rotunda/></motion.div></div></div></section>}

function ContactFooter(){return <><section id="company" className="contact"><div className="shell"><motion.h2 initial={{opacity:0,y:90}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.4}} transition={{duration:1,ease}}>GET IN TOUCH</motion.h2><div className="contact-bottom"><p>Build programmable accounts, global payments, treasury automation, and real-time settlement on one financial infrastructure platform.</p><a href="mailto:robinbank345@gmail.com">robinbank345@gmail.com <ArrowRight size={15}/></a></div></div></section><footer><div className="shell footer-grid"><div><Brand invert/><p>The infrastructure bank for digital dollars.</p></div>{[["Products","Accounts","Payments","Treasury"],["Resources","Documentation","Newsroom","Status"],["Company","About","Careers","Contact"]].map(([h,...links])=><div key={h}><h4>{h}</h4>{links.map(x=><a href={x === "Contact" ? "mailto:robinbank345@gmail.com" : x === "Documentation" ? "#developers" : x === "Accounts" || x === "Payments" || x === "Treasury" ? "#products" : "#company"} key={x}>{x}</a>)}</div>)}</div><div className="shell copyright">© 2026 ROBINBANK. All rights reserved.</div></footer></>}

export default function Site(){return <main><Header/><Hero/><ProductMap/><ArchitectureSequence/><Onyx/><Developers/><DarkBank/><ContactFooter/></main>}
