{
let lang="en";
const nav=document.querySelector("nav"),mb=document.getElementById("menu");
const ml=()=>mb.setAttribute("aria-label",nav.classList.contains("open")?(lang=="km"?"បិទ":"Close"):(lang=="km"?"ម៉ឺនុយ":"Menu"));
mb.addEventListener("click",()=>{const o=nav.classList.toggle("open");mb.setAttribute("aria-expanded",o);ml()});
nav.querySelectorAll(".links a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");mb.setAttribute("aria-expanded","false");ml()}));

const root=document.documentElement,tb=document.getElementById("theme"),mq=matchMedia("(prefers-color-scheme: dark)");
let st=null;try{st=localStorage.getItem("theme")}catch(e){}
const isDark=()=>st?st=="dark":root.dataset.theme?root.dataset.theme=="dark":mq.matches;
const showT=()=>{const d=isDark();root.classList.toggle("dk",d);root.classList.toggle("lt",!d);tb.setAttribute("aria-label",d?(lang=="km"?"ប្តូរទៅពន្លឺ":"Switch to light mode"):(lang=="km"?"ប្តូរទៅងងឹត":"Switch to dark mode"))};
tb.addEventListener("click",()=>{st=isDark()?"light":"dark";try{localStorage.setItem("theme",st)}catch(e){}showT()});
new MutationObserver(showT).observe(root,{attributes:true,attributeFilter:["data-theme"]});
mq.addEventListener("change",showT);
showT();
// To show a screenshot, add the file and set img to "assets/images/web-login-project.jpg"
const f={t:"Web login",img:"",p:"People need a safe way to create an account and sign in to a website.",r:"Solo project: I designed and built the whole thing, front end and back end.",res:"A working login system with sign up, remember me, one-hour password reset links by email, hashed passwords and Google sign-in.",tags:["HTML/CSS","JavaScript","PHP","MySQL"]};
document.getElementById('projects').innerHTML=`<article class="feat${f.img?"":" noimg"}">${f.img?`<div class="shot"><img src="${f.img}" alt="Screenshot of the Web login project" loading="lazy" width="1200" height="682"></div>`:""}<div class="info"><span class="tag">Featured</span><h3>${f.t}</h3><dl><div><dt>Problem</dt><dd>${f.p}</dd></div><div><dt>Role</dt><dd>${f.r}</dd></div><div><dt>Result</dt><dd>${f.res}</dd></div></dl><div class="chips">${f.tags.map(g=>`<span>${g}</span>`).join('')}</div></div></article>`;

const skills=[
{h:"Front end",s:["HTML","CSS","JavaScript","Responsive design"]},
{h:"Back end",s:["PHP","Sessions & login","Password hashing","Email password reset"]},
{h:"Database",s:["MySQL","SQL queries","Database design"]},
{h:"Tools",s:["Git","GitHub","Google sign-in"]},
{h:"AI tools",s:["Claude Code","ChatGPT","Gemini","Prompt writing","AI-assisted coding"]}
];
document.getElementById('skillgrid').innerHTML=skills.map(x=>`<section><h3>${x.h}</h3><ul>${x.s.map(s=>`<li>${s}</li>`).join('')}</ul></section>`).join('');

const en=new WeakMap();
const walk=()=>{const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement.closest("svg,script,style,.lang")?2:1});let n;while(n=w.nextNode()){if(!en.has(n))en.set(n,n.nodeValue);const o=en.get(n),k=o.trim();if(!k)continue;n.nodeValue=lang=="km"&&KH[k]?o.replace(k,KH[k]):o}};
const setLang=l=>{lang=l;document.documentElement.lang=l;document.querySelectorAll(".lang button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.l==l));walk();try{localStorage.setItem("lang",l)}catch(e){}};
document.querySelectorAll(".lang button").forEach(b=>b.addEventListener("click",()=>setLang(b.dataset.l)));
let saved="en";try{saved=localStorage.getItem("lang")||"en"}catch(e){}
setLang(saved);

}
