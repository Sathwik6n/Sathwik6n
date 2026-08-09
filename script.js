const typed = document.getElementById("typed");
const words = ["Ethical Hacking","Java Developer","Problem Solver","AI Enthusiast"];
let wi=0, ci=0, deleting=false;
function type(){
  const word=words[wi];
  typed.textContent=word.slice(0,ci);
  if(!deleting && ci<word.length){ci++;setTimeout(type,85)}
  else if(!deleting){deleting=true;setTimeout(type,1300)}
  else if(ci>0){ci--;setTimeout(type,45)}
  else{deleting=false;wi=(wi+1)%words.length;setTimeout(type,300)}
}
type();

const nav=document.querySelector("nav"), menu=document.querySelector(".menu-toggle");
menu.addEventListener("click",()=>nav.classList.toggle("open"));
document.querySelectorAll("nav a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));

const observer=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add("visible")})
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));

const sections=[...document.querySelectorAll("main section[id]")];
const links=[...document.querySelectorAll("nav a")];
const sectionObserver=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      links.forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+e.target.id));
    }
  })
},{rootMargin:"-35% 0px -55% 0px"});
sections.forEach(s=>sectionObserver.observe(s));

const canvas=document.getElementById("particles"), ctx=canvas.getContext("2d");
let particles=[];
function resize(){canvas.width=innerWidth;canvas.height=innerHeight;particles=Array.from({length:Math.min(90,Math.floor(innerWidth/14))},()=>({x:Math.random()*canvas.width,y:Math.random()*canvas.height,r:Math.random()*1.5+.3,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25}))}
function draw(){
 ctx.clearRect(0,0,canvas.width,canvas.height);
 particles.forEach((p,i)=>{
   p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>canvas.width)p.vx*=-1;if(p.y<0||p.y>canvas.height)p.vy*=-1;
   ctx.fillStyle="rgba(90,190,255,.55)";ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();
   for(let j=i+1;j<particles.length;j++){let q=particles[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<105){ctx.strokeStyle=`rgba(70,160,255,${.10*(1-d/105)})`;ctx.lineWidth=.5;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke()}}
 });
 requestAnimationFrame(draw)
}
addEventListener("resize",resize);resize();draw();

document.getElementById("contactForm").addEventListener("submit",e=>{
 e.preventDefault();
 const data=new FormData(e.currentTarget);
 const subject=encodeURIComponent("Portfolio enquiry from "+data.get("name"));
 const body=encodeURIComponent(data.get("message")+"\n\nReply to: "+data.get("email"));
 window.location.href=`mailto:sathwik6n@gmail.com?subject=${subject}&body=${body}`;
 document.getElementById("formNote").textContent="Opening your email client…";
});
