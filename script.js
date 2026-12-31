// Fireworks kecil dengan warna biru dan emas
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
let width=0,height=0,particles=[],rockets=[],lastLaunch=0;
const colors=["#8bbcf0","#a7d4ff","#6e9ed8","#c4dcfa","#f2cf83"];
function resizeCanvas(){
  const dpr=Math.min(window.devicePixelRatio||1,2);
  width=window.innerWidth;height=window.innerHeight;
  canvas.width=Math.floor(width*dpr);canvas.height=Math.floor(height*dpr);
  canvas.style.width=width+"px";canvas.style.height=height+"px";
  ctx.setTransform(dpr,0,0,dpr,0,0);
}
window.addEventListener("resize",resizeCanvas);resizeCanvas();
function launchRocket(x=Math.random()*width,targetY=height*(.12+Math.random()*.38)){
  rockets.push({x,y:height+8,targetY,speed:3.8+Math.random()*1.4,color:colors[Math.floor(Math.random()*colors.length)]});
}
function explode(x,y,color){
  const count=28+Math.floor(Math.random()*18);
  for(let i=0;i<count;i++){
    const angle=Math.PI*2*i/count+Math.random()*.08,speed=.6+Math.random()*2.1;
    particles.push({x,y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,life:34+Math.random()*22,max:56,color,size:.7+Math.random()*1.1});
  }
}
function animate(now){
  ctx.clearRect(0,0,width,height);
  ctx.fillStyle="rgba(247,251,255,.18)";ctx.fillRect(0,0,width,height);
  if(now-lastLaunch>1150){launchRocket();lastLaunch=now;}
  rockets=rockets.filter(r=>{
    r.y-=r.speed;ctx.beginPath();ctx.fillStyle=r.color;ctx.arc(r.x,r.y,1.5,0,Math.PI*2);ctx.fill();
    if(r.y<=r.targetY){explode(r.x,r.y,r.color);return false;}return true;
  });
  particles=particles.filter(p=>p.life>0);
  for(const p of particles){
    p.x+=p.vx;p.y+=p.vy;p.vy+=.015;p.vx*=.985;p.vy*=.985;p.life--;
    ctx.globalAlpha=Math.max(0,p.life/p.max);ctx.fillStyle=p.color;
    ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill();
  }
  ctx.globalAlpha=1;requestAnimationFrame(animate);
}
requestAnimationFrame(animate);

// Navigasi antar halaman penuh (tanpa scroll panjang)
let currentScreen="page-envelope";
function goToPage(id){
  const current=document.getElementById(currentScreen),next=document.getElementById(id);
  if(!next||id===currentScreen)return;
  current.classList.remove("active");current.classList.add("leaving");
  setTimeout(()=>current.classList.remove("leaving"),360);
  next.classList.add("active");currentScreen=id;
  if(id==="page-home"){
    for(let i=0;i<7;i++)setTimeout(()=>launchRocket(width*(.12+Math.random()*.76),height*(.12+Math.random()*.35)),i*180);
  }
}
const envelope=document.getElementById("envelopeBtn");
let opened=false;
envelope.addEventListener("click",()=>{
  if(opened)return;opened=true;envelope.classList.add("open");
  document.getElementById("hint").textContent="Your surprise is opening... ♡";
  setTimeout(()=>goToPage("page-home"),1150);
});
document.querySelectorAll("[data-next]").forEach(button=>button.addEventListener("click",()=>goToPage(button.dataset.next)));
document.getElementById("replay").addEventListener("click",()=>{
  for(let i=0;i<8;i++)setTimeout(()=>launchRocket(width*(.1+Math.random()*.8),height*(.1+Math.random()*.35)),i*180);
});
document.getElementById("restart").addEventListener("click",()=>{
  opened=false;envelope.classList.remove("open");
  document.getElementById("hint").textContent="Tap the envelope to open";
  goToPage("page-envelope");
});
