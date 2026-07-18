"use strict";

/* ==========================================
   MOHAMED T PORTFOLIO
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    initLoader();
    initTyping();
    initTheme();
    initCursor();
    initCounters();
    initProjectFilter();
    initProjectModal();
    initContactForm();
    initSmoothScroll();
    initMatrix();
    initParticles();

});

/* ==========================================
LOADER
========================================== */

function initLoader(){

const loader=document.getElementById("loader");

window.addEventListener("load",()=>{

setTimeout(()=>{

loader.style.opacity="0";
loader.style.pointerEvents="none";

setTimeout(()=>{
loader.remove();
},1000);

},1200);

});

}

/* ==========================================
THEME
========================================== */

function initTheme(){

const btn=document.getElementById("themeToggle");

const body=document.body;

if(localStorage.getItem("theme")==="light"){

body.classList.add("light");

}

btn.addEventListener("click",()=>{

body.classList.toggle("light");

if(body.classList.contains("light")){

localStorage.setItem("theme","light");

}else{

localStorage.setItem("theme","dark");

}

});

}

/* ==========================================
TYPING EFFECT
========================================== */

function initTyping(){

const element=document.getElementById("typing");

const words=[

"Cyber Security Engineer",

"Ethical Hacker",

"AI Security Researcher",

"Penetration Tester",

"Machine Learning Enthusiast"

];

let wordIndex=0;
let letter=0;
let deleting=false;

function type(){

const current=words[wordIndex];

if(!deleting){

element.textContent=current.substring(0,letter++);

if(letter>current.length){

deleting=true;

setTimeout(type,1500);

return;

}

}else{

element.textContent=current.substring(0,letter--);

if(letter===0){

deleting=false;

wordIndex++;

if(wordIndex>=words.length){

wordIndex=0;

}

}

}

setTimeout(type,deleting?40:90);

}

type();

}

/* ==========================================
CUSTOM CURSOR
========================================== */

function initCursor(){

const cursor=document.querySelector(".cursor");

document.addEventListener("mousemove",(e)=>{

cursor.style.left=e.clientX+"px";

cursor.style.top=e.clientY+"px";

});

}

/* ==========================================
COUNTERS
========================================== */

function initCounters(){

const counters=document.querySelectorAll(".counter");

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

const el=entry.target;

const target=+el.dataset.target;

let value=0;

const speed=target/80;

const timer=setInterval(()=>{

value+=speed;

if(value>=target){

value=target;

clearInterval(timer);

}

el.textContent=Math.floor(value);

},20);

observer.unobserve(el);

}

});

});

counters.forEach(counter=>observer.observe(counter));

}

/* ==========================================
SMOOTH SCROLL
========================================== */

function initSmoothScroll(){

document.querySelectorAll("a[href^='#']").forEach(link=>{

link.addEventListener("click",(e)=>{

e.preventDefault();

const target=document.querySelector(link.getAttribute("href"));

if(target){

target.scrollIntoView({

behavior:"smooth"

});

}

});

});

}
/* ==========================================
MATRIX RAIN
========================================== */

function initMatrix(){

const canvas=document.getElementById("matrixCanvas");

if(!canvas) return;

const ctx=canvas.getContext("2d");

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

const chars="01ABCDEFGHIJKLMNOPQRSTUVWXYZ#$%^&*";

const fontSize=16;

const columns=Math.floor(canvas.width/fontSize);

const drops=[];

for(let i=0;i<columns;i++) drops[i]=1;

function draw(){

ctx.fillStyle="rgba(0,0,0,.08)";
ctx.fillRect(0,0,canvas.width,canvas.height);

ctx.fillStyle="#00ffee";
ctx.font=fontSize+"px monospace";

for(let i=0;i<drops.length;i++){

const text=chars[Math.floor(Math.random()*chars.length)];

ctx.fillText(text,i*fontSize,drops[i]*fontSize);

if(drops[i]*fontSize>canvas.height && Math.random()>0.975){

drops[i]=0;

}

drops[i]++;

}

requestAnimationFrame(draw);

}

draw();

window.addEventListener("resize",()=>{

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

});

}

/* ==========================================
PARTICLES
========================================== */

function initParticles(){

const container=document.getElementById("particles");

if(!container) return;

for(let i=0;i<80;i++){

const dot=document.createElement("span");

dot.className="particle";

dot.style.left=Math.random()*100+"%";
dot.style.top=Math.random()*100+"%";

const size=Math.random()*5+2;

dot.style.width=size+"px";
dot.style.height=size+"px";

dot.style.animationDuration=(Math.random()*10+8)+"s";
dot.style.animationDelay=Math.random()*6+"s";

container.appendChild(dot);

}

}

/* ==========================================
PROJECT FILTER
========================================== */

function initProjectFilter(){

const buttons=document.querySelectorAll(".project-filter button");

const cards=document.querySelectorAll(".project-card");

buttons.forEach(btn=>{

btn.addEventListener("click",()=>{

buttons.forEach(b=>b.classList.remove("active"));

btn.classList.add("active");

const filter=btn.dataset.filter;

cards.forEach(card=>{

if(filter==="all"||card.classList.contains(filter)){

card.style.display="block";

}else{

card.style.display="none";

}

});

});

});

}

/* ==========================================
PROJECT MODAL
========================================== */

function initProjectModal(){

const modal=document.getElementById("projectModal");

if(!modal) return;

const title=document.getElementById("modalTitle");
const desc=document.getElementById("modalDescription");

const buttons=document.querySelectorAll(".projectBtn");

buttons.forEach((btn,index)=>{

btn.addEventListener("click",()=>{

const projects=[

{
title:"Detection of Adversarial Attacks",
description:"Production-grade cybersecurity platform detecting adversarial ML attacks using React, Python, TensorFlow and ONNX."
},

{
title:"AI Content Detection",
description:"Multimodal AI-generated content detection platform covering text, image and audio forensic analysis."
},

{
title:"Coal Data Analyser",
description:"Industrial analytics dashboard developed during internship at NLC India Limited."
}

];

title.textContent=projects[index].title;
desc.textContent=projects[index].description;

modal.style.display="flex";

});

});

document.querySelector(".closeModal").onclick=()=>{

modal.style.display="none";

};

window.onclick=e=>{

if(e.target===modal){

modal.style.display="none";

}

};

}

/* ==========================================
CONTACT FORM
========================================== */

function initContactForm(){

const form=document.getElementById("contactForm");

if(!form) return;

form.addEventListener("submit",e=>{

e.preventDefault();

const inputs=form.querySelectorAll("input,textarea");

let valid=true;

inputs.forEach(input=>{

if(!input.value.trim()){

valid=false;
input.style.borderColor="red";

}else{

input.style.borderColor="";

}

});

if(valid){

alert("✅ Thank you! Your message is ready to be sent.");

form.reset();

}

});

}

/* ==========================================
MOBILE MENU
========================================== */

const menu=document.getElementById("menuBtn");

if(menu){

menu.addEventListener("click",()=>{

document.querySelector("nav").classList.toggle("show");

});

}

/* ==========================================
SCROLL REVEAL
========================================== */

const revealItems=document.querySelectorAll(
"section,.project-card,.timeline-item,.achievement-card,.info-card"
);

const revealObserver=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("visible");

}

});

},{
threshold:.15
});

revealItems.forEach(item=>revealObserver.observe(item));

/* ==========================================
ACTIVE NAVIGATION
========================================== */

const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll("nav a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const top=section.offsetTop-120;

if(pageYOffset>=top){

current=section.id;

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});

/* ==========================================
END
========================================== */

console.log("%cPortfolio Loaded Successfully",
"color:#00ffee;font-size:18px;font-weight:bold");
