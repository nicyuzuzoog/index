"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";

/* ─── DATA ──────────────────────────────────────────────── */
const internships = [
  { title: "Software Development", desc: "Build real-world applications, APIs, and systems under senior developer mentorship." },
  { title: "Networking & Internet Technology", desc: "Configure networks, manage infrastructure, and learn enterprise IT systems." },
  { title: "Accounting", desc: "Gain hands-on experience with financial systems, reporting and business analytics." },
  { title: "Electronics & Telecommunication", desc: "Work with hardware, signal systems, and cutting-edge telecom technologies." },
  { title: "Computer Systems & Architecture", desc: "Deep-dive into hardware-software integration, OS internals and system design." },
];

const desktopProducts = [
  { gen: "Core i7", models: "13th · 10th · 9th · 6th · 4th Gen" },
  { gen: "Core i5", models: "12th · 10th · 8th · 7th Gen" },
  { gen: "Core i3", models: "10th · 8th · 7th · 4th Gen" },
  { gen: "Pentium & Duo Core", models: "Various generations" },
];

const laptopTypes = [
  "i7 · i5 · i3 · Pentium",
  "HDD & SSD options",
  "Touch & non-touch screen",
  "Monitors 19″ – 27″",
];

const stats = [
  { value: "5+", label: "Years of Excellence" },
  { value: "200+", label: "Interns Trained" },
  { value: "5", label: "Tech Disciplines" },
  { value: "5yr", label: "Max Guarantee" },
];

const aboutCards = [
  { label: "Expert Mentors", val: "Seasoned professionals across all tech disciplines" },
  { label: "Real Projects", val: "Work on live systems and actual business solutions" },
  { label: "Certificate", val: "Industry-recognized certification upon completion" },
  { label: "Guarantee", val: "1 – 5 year warranty on all devices sold" },
];

/* ─── COMPONENT ─────────────────────────────────────────── */
export default function Knax250Landing() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const [activeCard, setActiveCard] = useState<number | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef   = useRef<number>(0);

  /* scroll nav */
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  /* particle canvas */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    const pts = Array.from({ length: 55 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.38,
      vy: (Math.random() - 0.5) * 0.38,
      r: Math.random() * 1.8 + 0.8,
      a: Math.random() * 0.45 + 0.1,
    }));
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pts.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width)  p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(30,120,255,${p.a})`; ctx.fill();
      });
      for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
        const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
        const d = Math.sqrt(dx*dx + dy*dy);
        if (d < 115) {
          ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y);
          ctx.strokeStyle = `rgba(30,120,255,${0.11*(1-d/115)})`; ctx.lineWidth = 0.7; ctx.stroke();
        }
      }
      animRef.current = requestAnimationFrame(draw);
    };
    draw();
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(animRef.current); window.removeEventListener("resize", resize); };
  }, []);

  /* ─── RENDER ─────────────────────────────────────────── */
  return (
    <div style={{ fontFamily:"'Outfit','Segoe UI',sans-serif", background:"#f8faff", color:"#0a1628", minHeight:"100vh" }}>
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap');
      *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
      html{scroll-behavior:smooth}

      /* ── buttons ── */
      .btn-p{background:linear-gradient(135deg,#1a6fd4,#0e4fa8);color:#fff!important;border:none;border-radius:8px;padding:.75rem 1.6rem;font-weight:700;font-size:.95rem;cursor:pointer;text-decoration:none;display:inline-block;transition:all .25s;box-shadow:0 4px 16px rgba(26,111,212,.35);font-family:inherit;text-align:center}
      .btn-p:hover{transform:translateY(-2px);box-shadow:0 8px 24px rgba(26,111,212,.5)}
      .btn-o{background:transparent;color:#fff!important;border:2px solid rgba(255,255,255,.6);border-radius:8px;padding:.7rem 1.5rem;font-weight:700;font-size:.95rem;cursor:pointer;text-decoration:none;display:inline-block;transition:all .25s;font-family:inherit;text-align:center}
      .btn-o:hover{background:rgba(255,255,255,.12);border-color:#fff;transform:translateY(-2px)}
      .btn-wa{background:#25d366;color:#fff!important;border:none;border-radius:8px;padding:.75rem 1.6rem;font-weight:700;font-size:.95rem;cursor:pointer;text-decoration:none;display:inline-block;transition:all .25s;box-shadow:0 4px 16px rgba(37,211,102,.35);font-family:inherit;text-align:center}
      .btn-wa:hover{transform:translateY(-2px);box-shadow:0 8px 24px rgba(37,211,102,.5);background:#20ba59}

      /* ── badge ── */
      .badge{display:inline-block;background:rgba(26,111,212,.1);color:#1a6fd4;border:1px solid rgba(26,111,212,.25);border-radius:999px;padding:.3rem 1rem;font-size:.75rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;margin-bottom:1rem}
      .badge-dark{background:rgba(26,111,212,.2);color:#6aabff;border-color:rgba(26,111,212,.4)}

      /* ── nav ── */
      .nav-link{color:rgba(255,255,255,.85);text-decoration:none;font-weight:500;font-size:.9rem;transition:color .2s;padding:.5rem 0}
      .nav-link:hover{color:#fff}

      /* ── hamburger ── */
      .hbg{display:none;flex-direction:column;gap:5px;cursor:pointer;background:none;border:none;padding:6px}
      .hbg span{display:block;width:24px;height:2px;background:#fff;border-radius:2px;transition:all .3s}
      .mob-menu{display:none;flex-direction:column;background:rgba(10,22,40,.99);border-top:1px solid rgba(26,111,212,.2);padding:.75rem 5% 1.25rem;gap:0}
      .mob-menu.open{display:flex}
      .mob-menu .nav-link{padding:.9rem 0;border-bottom:1px solid rgba(255,255,255,.06);font-size:1rem;display:block}
      .mob-menu .btn-p,.mob-menu .btn-o,.mob-menu .btn-wa{margin-top:.75rem;width:100%;padding:.85rem;display:block}

      /* ── internship card ── */
      .icard{background:#fff;border:1px solid rgba(26,111,212,.12);border-radius:16px;padding:1.75rem;transition:all .3s;position:relative;overflow:hidden;cursor:default}
      .icard::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,#1a6fd4,#0e4fa8);transform:scaleX(0);transform-origin:left;transition:transform .3s}
      .icard:hover::before{transform:scaleX(1)}
      .icard:hover{border-color:rgba(26,111,212,.3);box-shadow:0 16px 40px rgba(26,111,212,.15);transform:translateY(-4px)}

      /* ── product card ── */
      .pcard{background:#fff;border:1px solid rgba(26,111,212,.12);border-radius:14px;padding:1.5rem;transition:all .28s}
      .pcard:hover{box-shadow:0 12px 32px rgba(26,111,212,.14);transform:translateY(-3px);border-color:rgba(26,111,212,.28)}

      /* ── layouts ── */
      .hero-inner{display:flex;align-items:center;gap:4rem}
      .hero-logo{flex:0 0 auto;display:flex;justify-content:center}
      .stats-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:1.5rem}
      .about-grid{display:grid;grid-template-columns:1fr 1fr;gap:4rem;align-items:center}
      .about-cards{display:grid;grid-template-columns:1fr 1fr;gap:1rem}
      .cta-grid{display:grid;grid-template-columns:1fr 1fr;gap:2rem}
      .products-grid{display:grid;grid-template-columns:1fr 1fr;gap:2rem}
      .desktop-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:1rem}
      .laptop-list{display:grid;grid-template-columns:repeat(2,1fr);gap:.75rem}
      .footer-cols{display:flex;gap:4rem;margin-bottom:3rem;flex-wrap:wrap}
      .footer-bottom{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem}
      .social-row{display:flex;gap:1rem;margin-top:1.2rem;flex-wrap:wrap}

      /* ── animations ── */
      @keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
      @keyframes spinR{from{transform:rotate(0deg)}to{transform:rotate(-360deg)}}
      @keyframes fadeUp{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}}
      .fa{animation:fadeUp .8s ease .1s both}
      .fb{animation:fadeUp .8s ease .3s both}
      .fc{animation:fadeUp .8s ease .5s both}
      .ring1{animation:spin 22s linear infinite}
      .ring2{animation:spinR 16s linear infinite}

      /* ══ RESPONSIVE ══ */
      @media(max-width:900px){
        .about-grid{grid-template-columns:1fr;gap:2.5rem}
        .hero-logo{display:none}
        .products-grid{grid-template-columns:1fr}
      }
      @media(max-width:768px){
        .nav-desktop{display:none!important}
        .hbg{display:flex}
        .stats-grid{grid-template-columns:repeat(2,1fr);gap:1rem}
        .cta-grid{grid-template-columns:1fr}
        .about-cards{grid-template-columns:1fr}
        .footer-cols{flex-direction:column;gap:2rem}
        .desktop-grid{grid-template-columns:1fr}
        .laptop-list{grid-template-columns:1fr}
      }
      @media(max-width:480px){
        .hero-btns{flex-direction:column!important}
        .hero-btns a{width:100%}
        .footer-bottom{flex-direction:column;align-items:flex-start}
        .social-row{flex-direction:column}
      }
    `}</style>

    {/* ══════════════ NAV ══════════════ */}
    <nav style={{position:"fixed",top:0,left:0,right:0,zIndex:100,background:scrolled?"rgba(10,22,40,.97)":"rgba(10,22,40,.65)",backdropFilter:"blur(20px)",borderBottom:scrolled?"1px solid rgba(26,111,212,.3)":"none",transition:"all .3s"}}>
      <div style={{maxWidth:1200,margin:"0 auto",padding:"0 5%",display:"flex",alignItems:"center",justifyContent:"space-between",height:68}}>
        {/* Brand */}
        <div style={{display:"flex",alignItems:"center",gap:".75rem"}}>
          <div style={{position:"relative",width:44,height:44,flexShrink:0}}>
            <Image src="/logo.png" alt="Knax250 Logo" fill style={{objectFit:"contain"}} priority />
          </div>
          <div>
            <div style={{color:"#fff",fontWeight:800,fontSize:"1rem"}}>Knax_250</div>
            <div style={{color:"rgba(255,255,255,.4)",fontSize:".58rem",letterSpacing:".08em",textTransform:"uppercase"}}>Technology Ltd</div>
          </div>
        </div>
        {/* Desktop links */}
        <div className="nav-desktop" style={{display:"flex",alignItems:"center",gap:"1.8rem"}}>
          <a href="#programs"  className="nav-link">Programs</a>
          <a href="#products"  className="nav-link">Products</a>
          <a href="#about"     className="nav-link">About</a>
          <a href="#location"  className="nav-link">Location</a>
          <a href="https://mis.knax250.com/login" className="btn-p" style={{padding:".55rem 1.2rem",fontSize:".88rem"}}>Login</a>
        </div>
        {/* Hamburger */}
        <button className="hbg" onClick={()=>setMenuOpen(o=>!o)} aria-label="Toggle menu">
          <span style={{transform:menuOpen?"rotate(45deg) translateY(7px)":"none"}}/>
          <span style={{opacity:menuOpen?0:1}}/>
          <span style={{transform:menuOpen?"rotate(-45deg) translateY(-7px)":"none"}}/>
        </button>
      </div>
      {/* Mobile menu */}
      <div className={`mob-menu ${menuOpen?"open":""}`}>
        <a href="#programs" className="nav-link" onClick={()=>setMenuOpen(false)}>Programs</a>
        <a href="#products" className="nav-link" onClick={()=>setMenuOpen(false)}>Products</a>
        <a href="#about"    className="nav-link" onClick={()=>setMenuOpen(false)}>About</a>
        <a href="#location" className="nav-link" onClick={()=>setMenuOpen(false)}>Location</a>
        <a href="https://mis.knax250.com/login"     className="btn-p"  onClick={()=>setMenuOpen(false)}>Login to Portal</a>
        <a href="https://mis.knax250.com/register/1" className="btn-o" onClick={()=>setMenuOpen(false)}>Register Now</a>
        <a href="https://wa.me/c/250782562906" target="_blank" rel="noopener noreferrer" className="btn-wa" onClick={()=>setMenuOpen(false)}>View WhatsApp Catalog</a>
      </div>
    </nav>

    {/* ══════════════ HERO ══════════════ */}
    <section style={{position:"relative",minHeight:"100vh",background:"linear-gradient(135deg,#040d1f 0%,#0a1e3d 50%,#0d2a55 100%)",display:"flex",alignItems:"center",overflow:"hidden"}}>
      <canvas ref={canvasRef} style={{position:"absolute",inset:0,opacity:.7}}/>
      <div style={{position:"absolute",top:"18%",right:"5%",width:300,height:300,borderRadius:"50%",background:"radial-gradient(circle,rgba(26,111,212,.18) 0%,transparent 70%)",pointerEvents:"none"}}/>

      <div style={{maxWidth:1200,margin:"0 auto",padding:"120px 5% 80px",position:"relative",zIndex:2,width:"100%"}}>
        <div className="hero-inner">
          {/* Text */}
          <div style={{flex:1,minWidth:0}}>
            <div className="fa">
              <span style={{display:"inline-block",background:"rgba(26,111,212,.2)",border:"1px solid rgba(26,111,212,.4)",borderRadius:999,padding:".3rem 1rem",color:"#6aabff",fontSize:".78rem",fontWeight:700,letterSpacing:".1em",textTransform:"uppercase",marginBottom:"1.2rem"}}>
                Welcome to Knax_250 Technology Ltd
              </span>
              <h1 style={{fontSize:"clamp(2rem,5vw,3.8rem)",fontWeight:900,color:"#fff",lineHeight:1.08,letterSpacing:"-.02em",marginBottom:"1.2rem"}}>
                Tech Training &amp;<br/>
                <span style={{background:"linear-gradient(135deg,#4da3ff 0%,#6aabff 100%)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>
                  Devices You Trust
                </span>
              </h1>
            </div>
            <p className="fb" style={{color:"rgba(255,255,255,.65)",fontSize:"clamp(.95rem,2vw,1.1rem)",lineHeight:1.75,maxWidth:520,marginBottom:"2.5rem"}}>
              We offer ICT internships across 5 disciplines <strong style={{color:"#fff"}}>+</strong> sell &amp; buy desktops, laptops and accessories — with up to <strong style={{color:"#fff"}}>5-year guarantee</strong>.
            </p>
            <div className="fc hero-btns" style={{display:"flex",gap:"1rem",flexWrap:"wrap"}}>
              <a href="https://mis.knax250.com/register/1" className="btn-p" style={{fontSize:"1rem",padding:".85rem 2rem"}}>Apply for Internship →</a>
              <a href="https://wa.me/c/250782562906" target="_blank" rel="noopener noreferrer" className="btn-wa" style={{fontSize:"1rem",padding:".85rem 2rem"}}>View Product Catalog</a>
            </div>
          </div>

          {/* Spinning logo — hidden on mobile */}
          <div className="hero-logo">
            <div style={{position:"relative",width:260,height:260}}>
              <div className="ring1" style={{position:"absolute",inset:0,borderRadius:"50%",border:"1px solid rgba(26,111,212,.35)"}}/>
              <div className="ring2" style={{position:"absolute",inset:24,borderRadius:"50%",border:"1px solid rgba(26,111,212,.2)"}}/>
              <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center"}}>
                <div style={{position:"relative",width:175,height:175}}>
                  <Image src="/logo.png" alt="Knax250 Logo" fill style={{objectFit:"contain",filter:"drop-shadow(0 0 20px rgba(26,111,212,.5))"}} priority/>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="stats-grid" style={{marginTop:"4rem",paddingTop:"3rem",borderTop:"1px solid rgba(255,255,255,.08)"}}>
          {stats.map((s,i)=>(
            <div key={i} style={{textAlign:"center"}}>
              <div style={{fontSize:"clamp(1.8rem,4vw,2.8rem)",fontWeight:900,color:"#1a6fd4",lineHeight:1}}>{s.value}</div>
              <div style={{color:"rgba(255,255,255,.5)",fontSize:"clamp(.72rem,1.5vw,.85rem)",marginTop:".4rem",fontWeight:500}}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ══════════════ ICT PROGRAMS ══════════════ */}
    <section id="programs" style={{padding:"80px 5%",background:"#f8faff"}}>
      <div style={{maxWidth:1200,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:"3.5rem"}}>
          <div className="badge">ICT Training</div>
          <h2 style={{fontSize:"clamp(1.6rem,3.5vw,2.8rem)",fontWeight:800,color:"#0a1628",letterSpacing:"-.02em",marginBottom:"1rem"}}>Internship Disciplines</h2>
          <p style={{color:"#5a7290",fontSize:"clamp(.9rem,2vw,1.05rem)",maxWidth:520,margin:"0 auto",lineHeight:1.7}}>
            Real project experience, expert mentorship, and an industry-recognized certificate upon completion.
          </p>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(min(100%,270px),1fr))",gap:"1.25rem"}}>
          {internships.map((item,i)=>(
            <div key={i} className="icard" onMouseEnter={()=>setActiveCard(i)} onMouseLeave={()=>setActiveCard(null)} style={{borderColor:activeCard===i?"rgba(26,111,212,.3)":undefined}}>
              {/* image icon */}
              <div style={{width:48,height:48,position:"relative",marginBottom:"1rem",borderRadius:10,overflow:"hidden",background:"rgba(26,111,212,.08)",display:"flex",alignItems:"center",justifyContent:"center"}}>
                <Image src="/logo.png" alt="" fill style={{objectFit:"contain",padding:6,opacity:.7}}/>
              </div>
              <h3 style={{fontWeight:700,fontSize:"1rem",color:"#0a1628",marginBottom:".5rem"}}>{item.title}</h3>
              <p style={{color:"#5a7290",fontSize:".88rem",lineHeight:1.65}}>{item.desc}</p>
              <div style={{marginTop:"1.25rem"}}>
                <a href="https://mis.knax250.com/register/1" style={{color:"#1a6fd4",fontWeight:700,fontSize:".85rem",textDecoration:"none"}}>Apply Now →</a>
              </div>
            </div>
          ))}
        </div>
        <div style={{textAlign:"center",marginTop:"3rem"}}>
          <a href="https://mis.knax250.com/register/1" className="btn-p" style={{fontSize:"1rem",padding:".85rem 2.4rem"}}>Register for Internship →</a>
        </div>
      </div>
    </section>

    {/* ══════════════ PRODUCTS ══════════════ */}
    <section id="products" style={{padding:"80px 5%",background:"linear-gradient(135deg,#040d1f 0%,#0a1e3d 100%)"}}>
      <div style={{maxWidth:1200,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:"3.5rem"}}>
          <div className="badge badge-dark">Buy &amp; Sell</div>
          <h2 style={{fontSize:"clamp(1.6rem,3.5vw,2.8rem)",fontWeight:800,color:"#fff",letterSpacing:"-.02em",marginBottom:"1rem"}}>
            Computers &amp; Accessories
          </h2>
          <p style={{color:"rgba(255,255,255,.55)",fontSize:"clamp(.9rem,2vw,1.05rem)",maxWidth:520,margin:"0 auto",lineHeight:1.7}}>
            We sell &amp; buy desktops, laptops and accessories. All come with a <strong style={{color:"#fff"}}>1 – 5 year guarantee</strong>. Stock available now!
          </p>
        </div>

        <div className="products-grid">
          {/* Desktops */}
          <div style={{background:"rgba(255,255,255,.04)",border:"1px solid rgba(26,111,212,.25)",borderRadius:20,padding:"2rem"}}>
            <div style={{display:"flex",alignItems:"center",gap:".75rem",marginBottom:"1.5rem"}}>
              <div style={{width:40,height:40,position:"relative",flexShrink:0}}>
                <Image src="/logo.png" alt="" fill style={{objectFit:"contain",filter:"brightness(2)"}}/>
              </div>
              <h3 style={{color:"#fff",fontWeight:800,fontSize:"1.2rem"}}>Desktops &amp; All-in-One</h3>
            </div>
            <div className="desktop-grid">
              {desktopProducts.map((d,i)=>(
                <div key={i} className="pcard" style={{background:"rgba(255,255,255,.06)",borderColor:"rgba(26,111,212,.2)"}}>
                  <div style={{color:"#4da3ff",fontWeight:700,fontSize:".9rem",marginBottom:".35rem"}}>{d.gen}</div>
                  <div style={{color:"rgba(255,255,255,.55)",fontSize:".8rem",lineHeight:1.5}}>{d.models}</div>
                </div>
              ))}
            </div>
            <div style={{marginTop:"1.25rem",color:"rgba(255,255,255,.5)",fontSize:".82rem"}}>
              Monitors available: <strong style={{color:"#6aabff"}}>19″ up to 27″</strong>
            </div>
          </div>

          {/* Laptops */}
          <div style={{background:"rgba(255,255,255,.04)",border:"1px solid rgba(26,111,212,.25)",borderRadius:20,padding:"2rem"}}>
            <div style={{display:"flex",alignItems:"center",gap:".75rem",marginBottom:"1.5rem"}}>
              <div style={{width:40,height:40,position:"relative",flexShrink:0}}>
                <Image src="/logo.png" alt="" fill style={{objectFit:"contain",filter:"brightness(2)"}}/>
              </div>
              <h3 style={{color:"#fff",fontWeight:800,fontSize:"1.2rem"}}>Laptops</h3>
            </div>
            <div className="laptop-list">
              {laptopTypes.map((t,i)=>(
                <div key={i} style={{background:"rgba(255,255,255,.06)",border:"1px solid rgba(26,111,212,.2)",borderRadius:10,padding:"1rem",color:"rgba(255,255,255,.75)",fontSize:".88rem",lineHeight:1.5}}>
                  {t}
                </div>
              ))}
            </div>
            <div style={{marginTop:"1.5rem",background:"rgba(26,111,212,.15)",border:"1px solid rgba(26,111,212,.3)",borderRadius:10,padding:"1rem"}}>
              <div style={{color:"#6aabff",fontWeight:700,fontSize:".85rem",marginBottom:".3rem"}}>Guarantee</div>
              <div style={{color:"rgba(255,255,255,.65)",fontSize:".82rem"}}>1 year up to 5 years on all devices sold</div>
            </div>
          </div>
        </div>

        {/* WhatsApp CTA */}
        <div style={{textAlign:"center",marginTop:"3rem",padding:"2.5rem",background:"rgba(37,211,102,.08)",border:"1px solid rgba(37,211,102,.25)",borderRadius:16}}>
          <div style={{color:"#fff",fontWeight:800,fontSize:"clamp(1.1rem,2.5vw,1.4rem)",marginBottom:".75rem"}}>
            Ask us anything — we&apos;re on WhatsApp
          </div>
          <p style={{color:"rgba(255,255,255,.55)",fontSize:".9rem",marginBottom:"1.5rem"}}>
            View our full product catalog or inquire about prices &amp; stock directly.
          </p>
          <a href="https://wa.me/c/250782562906" target="_blank" rel="noopener noreferrer" className="btn-wa" style={{fontSize:"1rem",padding:".85rem 2.4rem"}}>
            Open WhatsApp Catalog
          </a>
        </div>
      </div>
    </section>

    {/* ══════════════ ABOUT ══════════════ */}
    <section id="about" style={{padding:"80px 5%",background:"#f8faff"}}>
      <div style={{maxWidth:1200,margin:"0 auto"}}>
        <div className="about-grid">
          <div>
            <div className="badge">About Us</div>
            <h2 style={{fontSize:"clamp(1.6rem,3vw,2.6rem)",fontWeight:800,color:"#0a1628",letterSpacing:"-.02em",marginBottom:"1.5rem",lineHeight:1.15}}>
              Five Years of<br/>
              <span style={{background:"linear-gradient(135deg,#1a6fd4,#0e4fa8)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>
                Technology Excellence
              </span>
            </h2>
            <p style={{color:"#5a7290",fontSize:"clamp(.9rem,1.8vw,1rem)",lineHeight:1.8,marginBottom:"1.2rem"}}>
              Knax_250 Technology Ltd has been a pioneer in nurturing technology talent and providing quality tech products since our founding. We bridge the gap between academic knowledge and industry-ready skills.
            </p>
            <p style={{color:"#7a9ab0",fontSize:".93rem",lineHeight:1.8,marginBottom:"2rem"}}>
              Whether you&apos;re looking for expert ICT training or a reliable computer with a long-term guarantee — we&apos;ve got you covered.
            </p>
            {/* Social links */}
            <div>
              <div style={{color:"#0a1628",fontWeight:700,fontSize:".85rem",marginBottom:".75rem",textTransform:"uppercase",letterSpacing:".06em"}}>Follow us</div>
              <div className="social-row">
                <a href="https://www.instagram.com/knax_250" target="_blank" rel="noopener noreferrer"
                  style={{display:"flex",alignItems:"center",gap:".5rem",background:"linear-gradient(135deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)",color:"#fff",borderRadius:8,padding:".6rem 1.1rem",textDecoration:"none",fontWeight:600,fontSize:".85rem"}}>
                  <div style={{width:20,height:20,position:"relative",flexShrink:0}}>
                    <Image src="/logo.png" alt="" fill style={{objectFit:"contain",filter:"brightness(10)"}}/>
                  </div>
                  Instagram @knax_250
                </a>
                <a href="https://wa.me/c/250782562906" target="_blank" rel="noopener noreferrer"
                  style={{display:"flex",alignItems:"center",gap:".5rem",background:"#25d366",color:"#fff",borderRadius:8,padding:".6rem 1.1rem",textDecoration:"none",fontWeight:600,fontSize:".85rem"}}>
                  <div style={{width:20,height:20,position:"relative",flexShrink:0}}>
                    <Image src="/logo.png" alt="" fill style={{objectFit:"contain",filter:"brightness(10)"}}/>
                  </div>
                  WhatsApp Catalog
                </a>
              </div>
            </div>
          </div>
          <div className="about-cards">
            {aboutCards.map((item,i)=>(
              <div key={i} style={{background:"#fff",border:"1px solid rgba(26,111,212,.12)",borderRadius:12,padding:"1.25rem",transition:"all .28s",boxShadow:"0 2px 12px rgba(26,111,212,.06)"}}>
                <div style={{color:"#1a6fd4",fontWeight:700,fontSize:".85rem",marginBottom:".5rem"}}>{item.label}</div>
                <div style={{color:"#5a7290",fontSize:".82rem",lineHeight:1.6}}>{item.val}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* ══════════════ CTA ══════════════ */}
    <section style={{padding:"80px 5%",background:"linear-gradient(135deg,#040d1f 0%,#0a1e3d 100%)"}}>
      <div style={{maxWidth:860,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:"3rem"}}>
          <div className="badge badge-dark">Get Started</div>
          <h2 style={{fontSize:"clamp(1.6rem,3.5vw,2.6rem)",fontWeight:800,color:"#fff",letterSpacing:"-.02em"}}>Ready to Join Knax_250?</h2>
        </div>
        <div className="cta-grid">
          <div style={{background:"linear-gradient(135deg,#1a6fd4,#0e4fa8)",borderRadius:20,padding:"2.5rem",color:"#fff",textAlign:"center",boxShadow:"0 16px 48px rgba(26,111,212,.35)"}}>
            <div style={{width:52,height:52,position:"relative",margin:"0 auto 1rem"}}>
              <Image src="/logo.png" alt="" fill style={{objectFit:"contain",filter:"brightness(10)"}}/>
            </div>
            <h3 style={{fontWeight:800,fontSize:"1.2rem",marginBottom:".75rem"}}>New Student?</h3>
            <p style={{opacity:.8,fontSize:".9rem",lineHeight:1.6,marginBottom:"2rem"}}>Create your account and apply for our internship programs in minutes.</p>
            <a href="https://mis.knax250.com/register/1" style={{display:"block",background:"#fff",color:"#1a6fd4",borderRadius:8,padding:".8rem 1.5rem",fontWeight:700,textDecoration:"none",fontSize:".95rem"}}>
              Register Now →
            </a>
          </div>
          <div style={{background:"rgba(255,255,255,.05)",border:"1px solid rgba(26,111,212,.3)",borderRadius:20,padding:"2.5rem",textAlign:"center"}}>
            <div style={{width:52,height:52,position:"relative",margin:"0 auto 1rem"}}>
              <Image src="/logo.png" alt="" fill style={{objectFit:"contain",filter:"brightness(3) saturate(0)"}}/>
            </div>
            <h3 style={{fontWeight:800,fontSize:"1.2rem",color:"#fff",marginBottom:".75rem"}}>Already a Member?</h3>
            <p style={{color:"rgba(255,255,255,.55)",fontSize:".9rem",lineHeight:1.6,marginBottom:"2rem"}}>Welcome back! Sign in to access your internship portal and resources.</p>
            <a href="https://mis.knax250.com/login" className="btn-p" style={{display:"block",padding:".8rem 1.5rem"}}>
              Login to Portal →
            </a>
          </div>
        </div>
      </div>
    </section>

    {/* ══════════════ LOCATION ══════════════ */}
    <section id="location" style={{padding:"80px 5%",background:"#0a1628"}}>
      <div style={{maxWidth:1200,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:"3rem"}}>
          <div className="badge badge-dark">Find Us</div>
          <h2 style={{fontSize:"clamp(1.6rem,3vw,2.4rem)",fontWeight:800,color:"#fff",letterSpacing:"-.02em"}}>Our Location</h2>
          <p style={{color:"rgba(255,255,255,.5)",marginTop:".75rem",fontSize:"clamp(.88rem,1.8vw,1rem)"}}>Come visit us or reach out on WhatsApp to learn more.</p>
        </div>
        <div style={{borderRadius:16,overflow:"hidden",border:"1px solid rgba(26,111,212,.3)",boxShadow:"0 20px 60px rgba(0,0,0,.4)"}}>
          <iframe
            src="https://www.google.com/maps/embed?pb=!4v1776974917760!6m8!1m7!1sCAoSF0NJSE0wb2dLRUlDQWdJQ2V2T2pVcUFF!2m2!1d-1.949145814143238!2d30.05998743631952!3f238.55130822082995!4f-1.9678395955678099!5f1.5314711962746839"
            width="100%" height="400"
            style={{border:0,display:"block"}}
            allowFullScreen loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Knax250 Location"
          />
        </div>
      </div>
    </section>

    {/* ══════════════ FOOTER ══════════════ */}
    <footer style={{background:"#040d1f",borderTop:"1px solid rgba(26,111,212,.2)",padding:"60px 5% 32px"}}>
      <div style={{maxWidth:1200,margin:"0 auto"}}>
        <div className="footer-cols">
          {/* Brand col */}
          <div style={{flex:2,minWidth:200}}>
            <div style={{display:"flex",alignItems:"center",gap:".75rem",marginBottom:"1.2rem"}}>
              <div style={{position:"relative",width:40,height:40,flexShrink:0}}>
                <Image src="/logo.png" alt="Knax250 Logo" fill style={{objectFit:"contain"}}/>
              </div>
              <div style={{color:"#fff",fontWeight:800,fontSize:".95rem"}}>Knax_250 Technology Ltd</div>
            </div>
            <p style={{color:"rgba(255,255,255,.4)",fontSize:".85rem",lineHeight:1.7,maxWidth:260,marginBottom:"1.25rem"}}>
              Empowering the next generation of African tech professionals since 2020. We sell, buy and train.
            </p>
            <div style={{display:"flex",flexDirection:"column",gap:".6rem"}}>
              <a href="https://www.instagram.com/knax_250" target="_blank" rel="noopener noreferrer" style={{color:"rgba(255,255,255,.5)",textDecoration:"none",fontSize:".83rem"}}>
                Instagram: @knax_250
              </a>
              <a href="https://wa.me/c/250782562906" target="_blank" rel="noopener noreferrer" style={{color:"rgba(255,255,255,.5)",textDecoration:"none",fontSize:".83rem"}}>
                WhatsApp Catalog
              </a>
            </div>
          </div>

          {/* Programs col */}
          <div style={{flex:1,minWidth:130}}>
            <div style={{color:"#fff",fontWeight:700,fontSize:".88rem",marginBottom:"1rem"}}>ICT Programs</div>
            {["Software Development","Networking & IT","Accounting","Electronics & Telecom","Computer Systems"].map((p,i)=>(
              <div key={i} style={{marginBottom:".5rem"}}>
                <a href="https://mis.knax250.com/register/1" style={{color:"rgba(255,255,255,.45)",textDecoration:"none",fontSize:".83rem"}}>{p}</a>
              </div>
            ))}
          </div>

          {/* Links col */}
          <div style={{flex:1,minWidth:130}}>
            <div style={{color:"#fff",fontWeight:700,fontSize:".88rem",marginBottom:"1rem"}}>Quick Links</div>
            {([
              ["Login",     "https://mis.knax250.com/login"],
              ["Register",  "https://mis.knax250.com/register/1"],
              ["WhatsApp",  "https://wa.me/c/250782562906"],
              ["Instagram", "https://www.instagram.com/knax_250"],
            ] as [string,string][]).map(([label,href],i)=>(
              <div key={i} style={{marginBottom:".5rem"}}>
                <a href={href} target={href.startsWith("http")?"_blank":undefined} rel="noopener noreferrer" style={{color:"rgba(255,255,255,.45)",textDecoration:"none",fontSize:".83rem"}}>{label}</a>
              </div>
            ))}
          </div>
        </div>

        <div className="footer-bottom" style={{borderTop:"1px solid rgba(255,255,255,.07)",paddingTop:"1.5rem"}}>
          <div style={{color:"rgba(255,255,255,.3)",fontSize:".8rem"}}>© 2025 Knax_250 Technology Ltd. All rights reserved.</div>
          <div style={{display:"flex",gap:"1.5rem"}}>
            <a href="#" style={{color:"rgba(255,255,255,.35)",fontSize:".8rem",textDecoration:"none"}}>Privacy Policy</a>
            <a href="#" style={{color:"rgba(255,255,255,.35)",fontSize:".8rem",textDecoration:"none"}}>Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  </div>
  );
}