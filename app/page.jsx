'use client';
import {useEffect,useRef,useState} from 'react';
import dynamic from 'next/dynamic';
import gsap from 'gsap';
import {Waves,Box,Gamepad2,Grid2X2,Layers,Menu,ScanLine,Sparkle,X} from 'lucide-react';
const Scene=dynamic(()=>import('./Scene'),{ssr:false});
const products=[
 {name:'Bexyzo',filter:'3D',kind:'3D WORKSPACE',host:'3drr.betoo.co.in',copy:'A browser-based workspace for 3D visualization. Open Bexyzo to explore the application.',Icon:Box},
 {name:'GaneshQR',filter:'QR',kind:'DYNAMIC QR',host:'ganeshqr.betoo.co.in',copy:'Create branded QR codes, update their destinations after printing, and see where and how people scan them.',Icon:ScanLine},
 {name:'Slip Arrow',host:'sliparrow.betoo.co.in',filter:'Games',kind:'OCEAN PUZZLE GAME',Icon:Waves,copy:'Every sea creature in Slip Arrow is made of winding arrows. Trace a path and tap when the way out is clear. As the arrow glides away, a trail of white dots reveals the shape it leaves behind. Unravel manta rays, jellyfish, and more in offline levels, or try a fresh puzzle each day.'}
];
function Wordmark(){return <span className="wordmark"><img src="/icon.svg" alt="" width="33" height="33"/>betoo<span className="period">.</span></span>}
export default function Home(){
 const [menu,setMenu]=useState(false),[filter,setFilter]=useState('All products');
 const root=useRef(null);
 useEffect(()=>{const media=gsap.matchMedia();media.add('(prefers-reduced-motion: no-preference)',()=>{gsap.from('.intro-line',{y:18,opacity:0,duration:.65,stagger:.075,ease:'power3.out',clearProps:'all'});});return ()=>media.revert();},[]);
 return <main ref={root} id="top" className="bg-background text-foreground">
 <a className="skip" href="#products">Skip to products</a>
 <header className="shell"><a href="#top" aria-label="Betoo home"><Wordmark/></a>
 <nav className={menu?'open':''} aria-label="Main navigation">{[['Studio','#top'],['Products','#products'],['About','#about']].map(([n,h])=><a key={h} href={h} onClick={()=>setMenu(false)}>{n}</a>)}</nav>
 <a className="header-cta" href="#products"><Grid2X2 size={15}/> Product index</a>
 <button className="menu" aria-expanded={menu} aria-label="Toggle navigation" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></header>
 <section className="hero shell" aria-labelledby="headline"><div className="hero-copy"><p className="kicker intro-line"><i/> INDEPENDENT PRODUCT STUDIO</p>
 <h1 id="headline" className="intro-line">DIGITAL<br/><em>CRAFT.</em></h1>
 <p className="summary intro-line">I’m the maker behind Betoo, a studio building interactive 3D experiences, web tools, and puzzle games.</p>
 <div className="actions intro-line"><a className="button" href="#products"><Layers size={17}/>Explore products</a><a className="text-link" href="#about">About the studio</a></div></div>
 <figure className="art"><img src="/hero.webp" alt="Manga-style studio explorer in black ink against a vermilion sun" fetchPriority="high"/><figcaption><span/> STUDIO MASCOT</figcaption></figure></section>
 <div className="discipline"><div className="shell"><span><Box/>3D visualization</span><Sparkle/><span><ScanLine/>Dynamic QR</span><Sparkle/><span><Gamepad2/>Puzzle games</span></div></div>
 <section id="products" className="products shell"><p className="kicker"><i/> THE PRODUCT INDEX</p><div className="section-head"><h2>Selected work<span>.</span></h2><div className="filters" aria-label="Filter projects">{['All products','3D','QR','Games'].map(f=><button key={f} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}</button>)}</div></div>
 <div className="cards">{products.map((p,i)=>(filter==='All products'||filter===p.filter)&&<article key={p.name} className={p.filter==='Games'?'game-feature':''}>
 <div className={'cover cover-'+i}><span className="cover-tag"><p.Icon size={14}/>{p.kind}</span>{p.filter==='3D'?<Scene/>:p.filter==='Games'?<div className="ocean-study"><img className="jelly" src="/sliparrow.svg" alt="A jellyfish formed from winding mint arrows and a white dotted trail" loading="lazy"/></div>:<div className="qr-art"><span className="qr-sheet"><img src="/ganesh-qr.svg" alt="Scan to open GaneshQR"/><b>GaneshQR</b></span></div>}</div>
 <div className="card-copy"><h3>{p.name}</h3><p>{p.copy}</p>{p.host && <a className="product-link" href={'https://'+p.host} target="_blank" rel="noreferrer">Open {p.name}</a>}</div></article>)}</div></section>
 <section id="about" className="about"><div className="shell about-inner"><div><p className="kicker"><i/> ABOUT BETOO</p><h2>Behind the<br/>studio<span>.</span></h2></div><div><p className="about-lead">I build the products you see here.</p><p>Betoo is where I bring that work together. With Bexyzo, I’m exploring how people work with 3D on the web. With GaneshQR, I’m interested in what happens after a QR code goes to print. Slip Arrow turns my interest in shape and movement into a puzzle you can play.</p><a className="text-link" href="#products">Browse my work</a></div></div></section>
 <footer className="shell"><a href="#top" aria-label="Betoo home"><Wordmark/></a><span>Independent product studio</span><a href="#top">Back to top</a></footer></main>
}
