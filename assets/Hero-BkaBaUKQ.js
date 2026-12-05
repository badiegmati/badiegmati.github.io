import{j as e,m as o,r as d,b as x,c as v,A as w,u as S}from"./motion-C_qUCoyh.js";import{u as h,i as g,a as b,B as I,E as k,S as C}from"./index-BvnGBqOQ.js";import{D as T,A as z,f as L,e as E,T as M,L as $,g as R,M as N,P as D,h as O,i as A,j as Y}from"./icons-DWANx4G1.js";import"./react-BUl4l-I0.js";function B(){const a=x(0),s=x(0),n=v(a,{stiffness:75,damping:22}),r=v(s,{stiffness:75,damping:22});return d.useEffect(()=>{const i=t=>{a.set(t.clientX),s.set(t.clientY)};return window.addEventListener("mousemove",i,{passive:!0}),()=>window.removeEventListener("mousemove",i)},[a,s]),e.jsx(o.div,{"aria-hidden":!0,style:{x:n,y:r,translateX:"-50%",translateY:"-50%",position:"fixed",top:0,left:0,zIndex:0,pointerEvents:"none",width:"520px",height:"520px",borderRadius:"50%",filter:"blur(88px)",background:"radial-gradient(circle,rgba(99,102,241,.07),rgba(139,92,246,.04),transparent 70%)",willChange:"transform"}})}function F(){return e.jsxs("div",{className:"absolute inset-0 overflow-hidden pointer-events-none","aria-hidden":!0,children:[e.jsx("div",{className:"absolute inset-0",style:{backgroundImage:"radial-gradient(circle,rgba(148,163,184,.042) 1px,transparent 1px)",backgroundSize:"28px 28px"}}),e.jsx("div",{className:"absolute inset-0 opacity-[0.018]",style:{backgroundImage:`
            linear-gradient(45deg,  #6366f1 .5px, transparent .5px),
            linear-gradient(-45deg, #8b5cf6 .5px, transparent .5px)
          `,backgroundSize:"60px 60px"}})]})}function G({reduced:a}){const s=[{style:{top:"-12%",left:"-10%",width:520,height:520},colors:"#1e40af,#6d28d9",dur:20,dx:70,dy:50},{style:{bottom:"-12%",right:"-10%",width:440,height:440},colors:"#7c3aed,#0e7490",dur:26,dx:-65,dy:-55},{style:{top:"38%",left:"38%",width:260,height:260},colors:"#0891b2,#1e40af",dur:16,dx:35,dy:-35}];return e.jsx("div",{className:"absolute inset-0 pointer-events-none overflow-hidden","aria-hidden":!0,children:s.map((n,r)=>e.jsx(o.div,{animate:a?{}:{x:[0,n.dx,0],y:[0,n.dy,0],scale:[1,1.12,1]},transition:{duration:n.dur,repeat:1/0,ease:"easeInOut",repeatType:"mirror"},className:"absolute rounded-full",style:{...n.style,opacity:.065,filter:"blur(80px)",background:`linear-gradient(135deg,${n.colors})`,willChange:"transform"}},r))})}function _({reduced:a}){return a?null:e.jsx("div",{"aria-hidden":!0,className:"absolute inset-0 pointer-events-none overflow-hidden",style:{zIndex:1},children:e.jsx("div",{style:{position:"absolute",left:0,right:0,height:"120px",background:"linear-gradient(to bottom,transparent,rgba(99,102,241,.018),transparent)",animation:"h-scan 6s linear infinite",willChange:"transform"}})})}function P({reduced:a}){const s=d.useRef(null),n=d.useRef(0),r=d.useCallback(()=>{if(!s.current||n.current>30)return;const i=document.createElement("div"),t=Math.random()*2.5+1.2,u=Math.random()*4500+2800,l=["59,130,246","139,92,246","6,182,212","99,102,241"],c=l[Math.floor(Math.random()*l.length)];Object.assign(i.style,{position:"absolute",width:`${t}px`,height:`${t}px`,borderRadius:"50%",left:`${Math.random()*100}%`,top:`${Math.random()*100}%`,background:`rgba(${c},.72)`,boxShadow:`0 0 ${t*3}px rgba(${c},.55)`,opacity:"0",pointerEvents:"none",willChange:"transform, opacity"});const p=i.animate([{opacity:0,transform:"translateY(0) scale(0)"},{opacity:1,transform:`translateY(${-(Math.random()*70+35)}px) scale(1)`,offset:.38},{opacity:0,transform:`translateY(${-(Math.random()*160+90)}px) scale(.35)`}],{duration:u,easing:"cubic-bezier(.4,0,.2,1)"});s.current.appendChild(i),n.current++,p.onfinish=()=>{i.remove(),n.current--}},[]);return d.useEffect(()=>{if(a)return;const i=setInterval(r,110);return()=>clearInterval(i)},[a,r]),e.jsx("div",{ref:s,"aria-hidden":!0,className:"absolute inset-0 pointer-events-none z-0"})}function X({onDownload:a}){const s=h(),[n,r]=d.useState(!1),[i,t]=d.useState(!1),u=async()=>{if(!n){r(!0);try{await a()}catch{}r(!1),t(!0),setTimeout(()=>t(!1),2400)}};return e.jsxs("button",{onClick:u,disabled:n,className:`on-dark h-btn-shimmer group relative flex items-center gap-3
                 px-7 py-3.5 rounded-2xl font-semibold text-sm
                 text-white overflow-hidden border`,style:{background:"linear-gradient(135deg,#2563eb,#4f46e5,#7c3aed)",borderColor:"rgb(var(--fg)/calc(.12*var(--fk)))",boxShadow:"0 8px 28px rgba(99,102,241,.32), inset 0 1px 0 rgb(var(--fg)/calc(.1*var(--fk)))",transition:"transform .24s cubic-bezier(.34,1.56,.64,1), box-shadow .24s ease"},onMouseEnter:l=>{l.currentTarget.style.transform="translateY(-3px) scale(1.04)",l.currentTarget.style.boxShadow="0 14px 36px rgba(99,102,241,.44), inset 0 1px 0 rgb(var(--fg)/calc(.12*var(--fk)))"},onMouseLeave:l=>{l.currentTarget.style.transform="",l.currentTarget.style.boxShadow="0 8px 28px rgba(99,102,241,.32), inset 0 1px 0 rgb(var(--fg)/calc(.1*var(--fk)))"},children:[e.jsx(w,{mode:"wait",children:n?e.jsx(o.div,{initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},className:"w-4 h-4 border-2 rounded-full animate-spin",style:{borderColor:"rgb(var(--fg)/calc(.3*var(--fk)))",borderTopColor:"#fff"}},"spin"):i?e.jsx(o.span,{initial:{opacity:0,scale:.6},animate:{opacity:1,scale:1},exit:{opacity:0},style:{color:g("#86efac"),fontSize:"1rem"},children:"✓"},"done"):e.jsx(o.div,{initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},children:e.jsx(T,{size:17})},"icon")}),e.jsx("span",{children:s(i?"Téléchargé !":"Télécharger mon CV")}),e.jsx(z,{size:15,style:{opacity:.7,transition:"transform .28s ease"},className:"group-hover:translate-x-1"})]})}const y="/pdf/CV_Badie_Gmati_FR.pdf",V=[{icon:L,label:"Full-Stack",cls:"h-badge-a",style:{top:"16%",left:"3%"},border:"rgba(59,130,246,.28)",bg:"rgba(59,130,246,.1)",color:"#60a5fa"},{icon:E,label:"Edge AI",cls:"h-badge-b",style:{top:"58%",left:"2%"},border:"rgba(139,92,246,.28)",bg:"rgba(139,92,246,.1)",color:"#a78bfa"},{icon:M,label:"DevOps",cls:"h-badge-c",style:{top:"16%",right:"3%"},border:"rgba(6,182,212,.28)",bg:"rgba(6,182,212,.1)",color:"#22d3ee"},{icon:$,label:"Microservices",cls:"h-badge-d",style:{top:"58%",right:"2%"},border:"rgba(16,185,129,.28)",bg:"rgba(16,185,129,.1)",color:"#34d399"}],H=[{href:"https://github.com/badiegmati",icon:O,label:"GitHub",hoverColor:"var(--n-f1f5f9)"},{href:"https://www.linkedin.com/in/badie-gmati/",icon:A,label:"LinkedIn",hoverColor:"#60a5fa"},{href:"mailto:badiegmati11@gmail.com",icon:N,label:"Email",hoverColor:"#34d399"}],W=["Ingénieur Full-Stack","Développeur IA Embarquée","Architecte Microservices","Expert Edge AI · Raspberry Pi"],U=[{icon:R,text:"Bouargoub, Nabeul, Tunisie",color:"#f87171"},{icon:N,text:"badiegmati11@gmail.com",color:"#60a5fa"},{icon:D,text:"+216 58 294 838",color:"#4ade80"}];function q({reduced:a}){const s=b(V);return e.jsx(e.Fragment,{children:s.map((n,r)=>e.jsxs(o.div,{initial:{opacity:0,scale:.7},animate:{opacity:1,scale:1},transition:{delay:r*.18+.9,duration:.5,ease:I},style:{...n.style,position:"absolute"},className:`hidden xl:flex items-center gap-2 px-3.5 py-2
                      rounded-2xl border backdrop-blur-md cursor-default select-none
                      ${a?"":n.cls}`,"aria-hidden":!0,children:[e.jsx("div",{className:"absolute inset-0 rounded-2xl",style:{background:n.bg,border:`1px solid ${n.border}`}}),e.jsx(n.icon,{size:13,style:{color:g(n.color),position:"relative",zIndex:1}}),e.jsx("span",{style:{color:g(n.color),fontSize:"11px",fontWeight:600,letterSpacing:".03em",position:"relative",zIndex:1},children:n.label})]},r))})}const K="/assets/logo-CnzdFh2Y.webp",j={hidden:{opacity:0},visible:{opacity:1,transition:{staggerChildren:.09,delayChildren:.18}}},m={hidden:{opacity:0,y:20},visible:{opacity:1,y:0,transition:{duration:.65,ease:k}}};function J({reduced:a}){const s=h(),[n,r]=d.useState(!1);return e.jsxs(o.div,{variants:m,className:"relative flex-shrink-0",onMouseEnter:()=>r(!0),onMouseLeave:()=>r(!1),children:[e.jsx("div",{className:`absolute -inset-8 rounded-full pointer-events-none ${a?"":"h-spin-cw"}`,style:{background:"conic-gradient(from 0deg,#3b82f6,#8b5cf6,#06b6d4,#6366f1,#3b82f6)",opacity:.22,filter:"blur(22px)"},"aria-hidden":!0}),e.jsx("div",{className:`absolute -inset-4 rounded-full border border-dashed
                    border-indigo-500/25 pointer-events-none ${a?"":"h-spin-ccw"}`,"aria-hidden":!0}),e.jsx("div",{className:`absolute -inset-2 rounded-full border border-blue-500/18
                    pointer-events-none ${a?"":"h-spin-cw"}`,style:{animationDuration:"22s"},"aria-hidden":!0}),!a&&[0,72,144,216,288].map((i,t)=>e.jsx("div",{"aria-hidden":!0,className:"h-orbit absolute inset-0 rounded-full pointer-events-none",style:{transformOrigin:"50% 50%",animationDelay:`${t*-2.4}s`},children:e.jsx("div",{style:{position:"absolute",top:"50%",left:"50%",width:7,height:7,borderRadius:"50%",background:t%2===0?"rgba(99,102,241,.65)":"rgba(139,92,246,.55)",boxShadow:"0 0 8px rgba(99,102,241,.5)",transform:`rotate(${i}deg) translateX(calc(50% + 142px)) translateY(-50%)`}})},t)),e.jsx(o.div,{whileHover:a?{}:{scale:1.04},transition:{type:"spring",stiffness:240,damping:20},className:"relative w-52 h-52 md:w-60 md:h-60 rounded-full p-[3px]",style:{background:"linear-gradient(135deg,#3b82f6,#8b5cf6,#06b6d4)",boxShadow:"0 0 48px rgba(99,102,241,.28), 0 20px 48px rgb(var(--sh)/calc(.45*var(--sk)))"},children:e.jsxs("div",{className:"w-full h-full rounded-full overflow-hidden relative",style:{background:"#0a0f1e"},children:[e.jsx("img",{src:K,alt:s("Badie Gmati — Ingénieur Logiciel"),className:"w-full h-full object-cover",style:{transition:"transform .7s ease"}}),e.jsx(w,{children:n&&e.jsx(o.div,{initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},transition:{duration:.28},className:"absolute inset-0 flex items-end justify-center pb-4",style:{background:"linear-gradient(to top,rgb(var(--s-1)/.72),transparent)"},children:e.jsx("span",{style:{color:"var(--n-e2e8f0)",fontSize:"10px",fontWeight:600,letterSpacing:".14em",textTransform:"uppercase"},children:s("Badie Gmati")})})})]})}),e.jsx("div",{className:`absolute bottom-3 right-3 w-5 h-5 rounded-full
                   border-[2.5px] border-gray-950`,style:{background:"linear-gradient(135deg,#4ade80,#10b981)"},children:!a&&e.jsx("div",{className:"h-ping absolute inset-0 rounded-full",style:{borderColor:"rgba(74,222,128,.4)",border:"1px solid"},"aria-hidden":!0})}),e.jsx(o.div,{initial:{opacity:0,x:16},animate:{opacity:1,x:0},transition:{delay:1.3,duration:.5,ease:k},className:`absolute -right-3 top-5 backdrop-blur-md
                   rounded-xl px-3 py-1.5 shadow-xl border`,style:{background:"rgb(var(--s-1)/.88)",borderColor:"rgba(74,222,128,.22)",boxShadow:"0 4px 16px rgb(var(--sh)/calc(.4*var(--sk)))"},children:e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("div",{className:`w-1.5 h-1.5 rounded-full ${a?"":"h-pulse-dot"}`,style:{background:"#4ade80"},"aria-hidden":!0}),e.jsx("span",{style:{color:g("#4ade80"),fontSize:"11px",fontWeight:600},children:s("Disponible")})]})})]})}function Q(){const a=b(W),[s,n]=d.useState(0),[r,i]=d.useState(""),[t,u]=d.useState(!1),[l,c]=d.useState(!1);return d.useEffect(()=>{const p=a[s];if(l){const f=setTimeout(()=>{u(!0),c(!1)},1800);return()=>clearTimeout(f)}if(!t&&r.length<p.length){const f=setTimeout(()=>i(p.slice(0,r.length+1)),52);return()=>clearTimeout(f)}if(!t&&r.length===p.length){c(!0);return}if(t&&r.length>0){const f=setTimeout(()=>i(r.slice(0,-1)),28);return()=>clearTimeout(f)}t&&r.length===0&&(u(!1),n(f=>(f+1)%a.length))},[r,t,l,s,a]),e.jsxs("span",{className:"h-grad",style:{backgroundImage:"linear-gradient(90deg,#60a5fa,#818cf8,#a78bfa,#60a5fa)"},children:[r,e.jsx(o.span,{animate:{opacity:[1,0,1]},transition:{duration:.75,repeat:1/0},style:{display:"inline-block",width:"2px",height:"1.1em",background:"#818cf8",borderRadius:"1px",marginLeft:"3px",verticalAlign:"middle"}})]})}const Z=`
  @keyframes h-grad {
    0%,100% { background-position: 0% 50% }
    50%      { background-position: 100% 50% }
  }
  @keyframes h-spin-cw  { to { transform: rotate(360deg)  } }
  @keyframes h-spin-ccw { to { transform: rotate(-360deg) } }
  @keyframes h-pulse-dot {
    0%,100% { transform: scale(1);   opacity: .9 }
    50%     { transform: scale(1.35); opacity: .5 }
  }
  @keyframes h-float-a {
    0%,100% { transform: translateY(0) rotate(0deg)  }
    50%     { transform: translateY(-14px) rotate(3deg) }
  }
  @keyframes h-float-b {
    0%,100% { transform: translateY(0) rotate(0deg)  }
    50%     { transform: translateY(-18px) rotate(-3deg) }
  }
  @keyframes h-scan {
    0%   { transform: translateY(-100%) }
    100% { transform: translateY(500%)  }
  }
  @keyframes h-shimmer {
    0%   { transform: translateX(-100%) skewX(-12deg) }
    100% { transform: translateX(220%)  skewX(-12deg) }
  }
  @keyframes h-ping {
    0%   { transform: scale(1);   opacity: .55 }
    100% { transform: scale(2.2); opacity: 0   }
  }
  @keyframes h-orbit {
    to { transform: rotate(360deg) }
  }

  .h-grad {
    background-size: 280% 280%;
    animation: h-grad 5s ease infinite;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .h-spin-cw  { animation: h-spin-cw  18s linear infinite }
  .h-spin-ccw { animation: h-spin-ccw 12s linear infinite }
  .h-float-a  { animation: h-float-a  4s ease-in-out infinite }
  .h-float-b  { animation: h-float-b  5s ease-in-out infinite }
  .h-orbit    { animation: h-orbit    12s linear infinite }
  .h-ping     { animation: h-ping     2.4s ease-out infinite }
  .h-pulse-dot{ animation: h-pulse-dot 2s ease-in-out infinite }

  /* Download button shimmer */
  .h-btn-shimmer::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, transparent, rgb(var(--fg)/calc(.14*var(--fk))), transparent);
    transform: translateX(-100%) skewX(-12deg);
    pointer-events: none;
  }
  .h-btn-shimmer:hover::after {
    animation: h-shimmer .65s ease forwards;
  }

  /* Stat card hover */
  .h-stat {
    transition: transform .28s cubic-bezier(.34,1.56,.64,1), box-shadow .28s ease;
    will-change: transform;
  }
  .h-stat:hover {
    transform: translateY(-5px) scale(1.04);
    box-shadow: 0 12px 28px rgb(var(--sh)/calc(.4*var(--sk)));
  }

  /* Social icon */
  .h-social {
    transition: transform .24s cubic-bezier(.34,1.56,.64,1);
    will-change: transform;
  }
  .h-social:hover { transform: translateY(-4px) scale(1.18) }
  .h-social:active{ transform: scale(.9); transition-duration: .1s }

  /* Badge floating */
  .h-badge-a { animation: h-float-a 4.2s ease-in-out infinite }
  .h-badge-b { animation: h-float-b 5.1s ease-in-out infinite }
  .h-badge-c { animation: h-float-a 3.8s ease-in-out infinite }
  .h-badge-d { animation: h-float-b 4.6s ease-in-out infinite }

  /* Scroll indicator */
  .h-scroll-mouse {
    transition: border-color .3s ease;
  }
  .h-scroll-mouse:hover { border-color: rgba(99,102,241,.6) }

  @media (prefers-reduced-motion: reduce) {
    .h-grad, .h-spin-cw, .h-spin-ccw, .h-float-a, .h-float-b,
    .h-orbit, .h-ping, .h-pulse-dot, .h-badge-a, .h-badge-b,
    .h-badge-c, .h-badge-d, .h-stat, .h-social {
      animation: none !important;
      transition: none !important;
      transform: none !important;
    }
  }
`;function ne(){const a=h(),s=b(U),n=b(H),r=S(),i=async()=>{try{const t=await fetch(y);if(!t.ok)throw new Error(`HTTP ${t.status}`);const u=await t.blob(),l=URL.createObjectURL(u),c=document.createElement("a");c.href=l,c.download="CV-Badie-Gmati.pdf",c.style.display="none",document.body.appendChild(c),c.click(),setTimeout(()=>{URL.revokeObjectURL(l),c.remove()},300)}catch(t){console.warn("[Hero] fallback →",t.message),window.open(y,"_blank","noopener,noreferrer")}};return e.jsxs(e.Fragment,{children:[e.jsx(C,{id:"hero-styles-v2",css:Z}),e.jsxs("section",{id:"home",className:`relative min-h-screen flex items-center justify-center
                   overflow-hidden mt-16`,style:{background:"transparent"},children:[e.jsx(F,{}),e.jsx(G,{reduced:r}),e.jsx(_,{reduced:r}),e.jsx(P,{reduced:r}),e.jsx(B,{}),e.jsx(q,{reduced:r}),e.jsx("div",{className:"container mx-auto px-4 md:px-8 relative z-10 py-16",children:e.jsx(o.div,{variants:j,initial:"hidden",animate:"visible",className:"max-w-5xl mx-auto",children:e.jsxs("div",{className:`flex flex-col lg:flex-row items-center
                            gap-12 lg:gap-16 mb-10`,children:[e.jsx(J,{reduced:r}),e.jsxs(o.div,{variants:j,className:"flex-1 text-center lg:text-left",children:[e.jsx(o.div,{variants:m,className:"mb-3",children:e.jsx("h1",{className:"font-black tracking-tight leading-none text-white",style:{fontSize:"clamp(2.6rem,6vw,4.2rem)"},children:e.jsx("span",{className:"h-grad",style:{backgroundImage:"linear-gradient(90deg,#60a5fa 0%,#818cf8 30%,#a78bfa 55%,#f472b6 80%,#60a5fa 100%)"},children:a("Badie Gmati")})})}),e.jsx(o.div,{variants:m,className:"mb-5 font-semibold",style:{height:"2.2rem",fontSize:"clamp(1rem,2.2vw,1.35rem)"},children:e.jsx(Q,{})}),e.jsxs(o.p,{variants:m,className:"mb-6 mx-auto lg:mx-0 max-w-lg leading-relaxed",style:{color:"var(--n-94a3b8)",fontSize:"14px"},children:[a("Diplômé")," ",e.jsx("span",{style:{color:g("#a78bfa"),fontWeight:600},children:a("Génie Logiciel Sciences Informatiques")})," ",a("avec mention")," ",e.jsx("span",{style:{color:g("#fbbf24"),fontWeight:700},children:a("Très Bien (17/20)")}),"."," ",a("Spécialisé en Full-Stack et IA embarquée.")]}),e.jsx(o.div,{variants:m,className:"flex flex-wrap justify-center lg:justify-start gap-2 mb-7",children:s.map(({icon:t,text:u,color:l},c)=>e.jsxs("div",{className:"flex items-center gap-2 px-3 py-1.5 rounded-full",style:{background:"rgb(var(--fg)/calc(.03*var(--fk)))",border:"1px solid rgb(var(--fg)/calc(.07*var(--fk)))",color:"var(--n-94a3b8)",fontSize:"11.5px",backdropFilter:"blur(8px)"},children:[e.jsx(t,{size:12,style:{color:l}}),e.jsx("span",{children:u})]},c))}),e.jsxs(o.div,{variants:m,className:`flex flex-col sm:flex-row justify-center
                             lg:justify-start gap-3 mb-7`,children:[e.jsx(X,{onDownload:i}),e.jsxs("button",{onClick:()=>document.getElementById("about")?.scrollIntoView({behavior:"smooth"}),className:`group flex items-center justify-center gap-2.5
                               px-7 py-3.5 rounded-2xl font-semibold text-sm border`,style:{background:"rgb(var(--fg)/calc(.04*var(--fk)))",borderColor:"rgb(var(--fg)/calc(.09*var(--fk)))",color:"var(--n-cbd5e1)",backdropFilter:"blur(10px)",transition:"background .22s ease, border-color .22s ease, transform .24s cubic-bezier(.34,1.56,.64,1)"},onMouseEnter:t=>{t.currentTarget.style.background="rgb(var(--fg)/calc(.07*var(--fk)))",t.currentTarget.style.transform="translateY(-2px) scale(1.03)"},onMouseLeave:t=>{t.currentTarget.style.background="rgb(var(--fg)/calc(.04*var(--fk)))",t.currentTarget.style.transform=""},children:[e.jsx("span",{children:a("Découvrir mon profil")}),e.jsx(Y,{size:16,style:{opacity:.7},className:"group-hover:translate-y-1 transition-transform duration-300"})]})]}),e.jsxs(o.div,{variants:m,className:"flex justify-center lg:justify-start items-center gap-2.5",children:[e.jsx("span",{style:{color:"var(--n-475569)",fontSize:"11.5px",marginRight:4},children:a("Me retrouver sur")}),n.map(({href:t,icon:u,label:l,hoverColor:c},p)=>e.jsxs("a",{href:t,target:t.startsWith("http")?"_blank":void 0,rel:"noopener noreferrer","aria-label":l,className:"h-social group relative p-2.5 rounded-xl border",style:{background:"rgb(var(--fg)/calc(.035*var(--fk)))",borderColor:"rgb(var(--fg)/calc(.07*var(--fk)))",backdropFilter:"blur(8px)"},children:[e.jsx(u,{size:18,style:{color:"var(--n-64748b)",transition:"color .22s ease"},onMouseEnter:f=>f.currentTarget.style.color=c,onMouseLeave:f=>f.currentTarget.style.color="var(--n-64748b)"}),e.jsx("span",{className:`absolute -top-8 left-1/2 -translate-x-1/2
                                   opacity-0 group-hover:opacity-100
                                   transition-opacity duration-200 pointer-events-none
                                   text-xs text-white px-2 py-1 rounded-lg whitespace-nowrap`,style:{background:"rgb(var(--s-1)/.95)",border:"1px solid rgb(var(--fg)/calc(.08*var(--fk)))"},children:l})]},p))]})]})]})})}),e.jsx(o.div,{initial:{opacity:0},animate:{opacity:1},transition:{delay:1.9,duration:.7},className:"absolute bottom-7 left-1/2 -translate-x-1/2 z-10",children:e.jsxs("div",{className:"h-scroll-mouse flex flex-col items-center gap-2 cursor-pointer group",onClick:()=>document.getElementById("about")?.scrollIntoView({behavior:"smooth"}),children:[e.jsx("div",{className:`w-5 h-9 rounded-full border-2 flex items-start
                         justify-center pt-1.5`,style:{borderColor:"rgba(99,102,241,.3)"},children:e.jsx(o.div,{animate:r?{}:{y:[0,10,0],opacity:[1,0,1]},transition:{duration:1.8,repeat:1/0,ease:"easeInOut"},className:"w-[2px] h-2 rounded-full",style:{background:"#818cf8"}})}),e.jsx("span",{style:{color:"var(--n-475569)",fontSize:"9.5px",letterSpacing:".14em",textTransform:"uppercase",transition:"color .22s ease"},className:"group-hover:!text-slate-400",children:a("Scroll")})]})})]})]})}export{ne as default};
