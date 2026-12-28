const $ = selector => document.querySelector(selector);
const projects = [
  {
    title: "ScriptMark",
    intro: "An AI-assisted grading tool that checks short answers and flags uncertain matches for teachers.",
    stack: "Java 21, MiniLM, semantic similarity",
    question: "What if a student understands the concept but uses different words from the answer key?",
    process: "Students can submit answers online or in a Word document. The app checks short answers against criteria set by the instructor. When the wording differs, a local language model compares the meaning of the two answers.",
    result: "Teachers can review uncertain matches and possible contradictions before publishing grades. This keeps the final decision with the instructor.",
    color: "#f77546",
    art: `<g transform="rotate(-12 320 160)">
      <rect x="183" y="45" width="286" height="319" rx="10" fill="#141413" opacity=".4"/>
      <rect x="174" y="36" width="286" height="320" rx="10" fill="#fff5e5"/>
      <text x="202" y="90" fill="#23201b" font-size="27" font-weight="800" letter-spacing="-1.7">ScriptMark</text>
      <path d="M204 124h217m-217 20h151m-151 52h188m-188 20h216m-216 46h119" stroke="#a8a197" stroke-width="6"/>
      <path d="M205 169h166" stroke="#ffab7a" stroke-width="13"/>
      <circle cx="425" cy="99" r="38" stroke="#23201b" stroke-width="3"/><path d="m408 100 12 12 24-26" stroke="#23201b" stroke-width="5"/></g>
      <g fill="#171717"><path d="M482 132Q486 202 548 205Q488 209 482 273Q478 210 416 205Q477 201 482 132M543 98Q546 130 576 133Q545 136 543 168Q540 136 509 133Q540 129 543 98"/></g>`
  },
  {
    title: "F1 Live Tracker",
    intro: "A live Formula 1 dashboard for following driver positions, lap times and race updates.",
    stack: "Node.js, Express, React, PostgreSQL, OpenF1 API",
    question: "How can a fan keep track of changes across the grid while a race is underway?",
    process: "A Node.js service polls OpenF1 for sessions, drivers, positions and laps every five seconds. It writes the data to PostgreSQL and serves it to the React frontend through a REST API.",
    result: "The dashboard refreshes automatically, letting fans compare positions and lap times without manually reloading the page.",
    link: "f1-live-tracker",
    color: "#252525",
    art: `<defs><pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" stroke="#ffffff16" stroke-width="2"/></pattern></defs>
    <rect width="640" height="330" fill="url(#grid)"/>
    <g transform="rotate(-13 320 165)" stroke-linejoin="round"><path id="track" d="M-20 105H267Q309 104 311 146L310 184Q316 218 357 203L478 80Q510 51 525 90L577 246Q598 299 552 292L300 261Q260 259 227 225L120 140Q111 131 91 132H-21" stroke-width="14" stroke="#f54c35"/>
    <path d="M-10 104H121" stroke="#fff" stroke-width="14"/><circle cx="120" cy="104" r="13" fill="#fff"/><circle cx="421" cy="138" r="13" fill="#ffdf47"/><circle cx="421" cy="138" r="22" stroke="#ffdf47" stroke-width="1.5"/>
    </g><text x="44" y="73" fill="white" font-size="42" font-weight="900" font-style="italic" letter-spacing="-2">F1 Live</text>
    <circle cx="60" cy="280" r="6" fill="#ff5338"/><text x="77" y="286" font-size="15" font-weight="600" letter-spacing="3" fill="white">LAP TIMING</text>`
  },
  {
    title: "Smart URL Shortener",
    intro: "Custom short links with click tracking, secure sign-in and an admin dashboard.",
    stack: "Java, Spring Boot, Spring Security, Thymeleaf, PostgreSQL",
    question: "How do you make a long link easy to share and keep track of how often it’s used?",
    process: "I built the application with Spring Boot and PostgreSQL. Signed-in users can create aliases and manage their links, while anyone with a short link can follow the public redirect.",
    result: "Users can see click counts for their links. Role-based permissions separate everyday link management from the admin dashboard.",
    link: "Smart-Url-Shortener",
    color: "#d4cfbf",
    art: `<g transform="rotate(-32 320 165)" fill="none" stroke-width="32">
    <rect x="122" y="104" width="220" height="122" rx="61" stroke="#22211f"/>
    <rect x="298" y="104" width="220" height="122" rx="61" stroke="#ff6630"/>
    <path d="M320 118q44 47 0 94" stroke="#d4cfbf" stroke-width="46"/>
    <path d="M307 110q35 16 35 55t-35 55" stroke="#22211f"/>
    <path d="M329 112q11-8 30-8h49" stroke="#ff6630"/>
    </g><path d="m490 197 14 22m-53-9 1 26m60-71 24 8M138 102l-12-22m54 10 2-26m-69 69-23-10" stroke="#211f1c" stroke-width="5"/>`
  },
  {
    title: "Store Management System",
    intro: "A responsive tool for managing stock, billing and sales records in one place.",
    stack: "Responsive web design, inventory management, sales tracking",
    question: "What information does a store need to handle day-to-day sales?",
    process: "I designed the application around three everyday tasks. Store staff can check inventory, create bills and review sales records in a single interface.",
    result: "A responsive layout keeps these tasks accessible across different screen sizes.",
    color: "#443e36",
    art: `<defs><g id="box"><path d="m0 0 88-45 88 45-88 45Z" fill="#fff5df"/><path d="m0 0 88 45v91L0 91Z" fill="#d2baa0"/><path d="m176 0-88 45v91l88-45Z" fill="#a98f73"/><path d="m40 -20 89 44v43l17-9V15L57-29Z" fill="#ff7142"/><path d="M17 64v18m6-15v18m9-14v18m5-16v18" stroke="#392d23" stroke-width="3"/></g></defs><use href="#box" x="138" y="155"/><use href="#box" x="326" y="155"/><use href="#box" x="232" y="102"/>
    <path d="M513 75v67M480 108h66" stroke="#ff8a55" stroke-width="14"/>`
  }
];
const list = $('#work-list');
const dialog = $('dialog');
const nextIcon = '<svg aria-hidden="true"><use href="#arrow"/></svg>';
for (const [index, project] of projects.entries()) {
  const button = document.createElement('button');
  button.className = 'work reveal';
  button.setAttribute('aria-haspopup','dialog');
  button.setAttribute('aria-label','Read about ' + project.title);
  button.innerHTML = `<span class="project-art" style="--bg:${project.color}" aria-hidden="true">
    <svg viewBox="0 0 640 330">${project.art}</svg></span>
    <h3>${project.title}${nextIcon}</h3><p>${project.intro}</p>`;
  button.addEventListener('click', () => {
    $('#project-body').innerHTML = `<div class="label">Project 0${index+1}</div>
      <h2 id="project-title">${project.title}<span>.</span></h2>
      <p><strong>${project.question}</strong></p>
      <h3>How it works</h3><p>${project.process}</p><br><p>${project.result}</p>
      <h3>${project.link || !index ? 'Technology' : 'Focus'}</h3><p>${project.stack}</p>
      ${project.link ? '<a class="primary" href="https://github.com/Mohamed-Askar7/'+project.link+'" target="_blank" rel="noopener">View on GitHub '+nextIcon+'</a>' : ''}`;
    dialog.showModal();
    dialog.scrollTop = 0;
  });
  list.append(button);
}
$('.close').onclick = () => dialog.close();
dialog.addEventListener('click', e => { if(e.target === dialog) dialog.close() });

const header = $('header');
const menu = $('.menu');
function toggleMenu(open) {
  header.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
}
menu.onclick = () => toggleMenu(!header.classList.contains('open'));
document.addEventListener('click', e => {
  if(!menu.contains(e.target)) toggleMenu(false);
});
document.addEventListener('keydown', e => {
  if(e.key==='Escape' && header.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
header.addEventListener('focusout',e=>{
  if(!header.contains(e.relatedTarget)) toggleMenu(false);
});
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const sections = [...document.querySelectorAll('main section')];
const navLinks = document.querySelectorAll('header nav a,.talk');
let active, frame;
function update() {
  frame = null;
  const scroll = window.scrollY;
  const atEnd = scroll + innerHeight >= document.documentElement.scrollHeight - 4;
  const here = atEnd ? 'contact' : sections.filter(el=>el.getBoundingClientRect().top < innerHeight*.36).pop()?.id || 'home';
  if(active !== here) {
    navLinks.forEach(a => a.hash==='#'+here ? a.setAttribute('aria-current','location') : a.removeAttribute('aria-current'));
    active=here;
  }
  header.classList.toggle('scrolled',scroll>26);
  const amount = reduced.matches ? 0 : Math.min(1, Math.max(0,scroll/$('#home').offsetHeight));
  $('.stage').style.setProperty('--n',amount.toFixed(4));
}
function schedule(){ if(!frame) frame=requestAnimationFrame(update) }
window.addEventListener('scroll',schedule,{passive:true});
window.addEventListener('resize',schedule);
reduced.addEventListener('change',schedule);
update();
if(!reduced.matches && 'IntersectionObserver' in window){
  const observer = new IntersectionObserver(entries=>{
    for(const {target,isIntersecting} of entries){
      if(isIntersecting){
        target.classList.remove('pending');
        observer.unobserve(target);
      }
    }
  },{rootMargin:'0px 0px -3%'});
  document.body.classList.add('motion');
  document.querySelectorAll('.reveal, .certs li').forEach(el=>{
    if(el.getBoundingClientRect().top>innerHeight) el.classList.add('pending');
    observer.observe(el);
  });
}
let timeout;
$('.email button').onclick = async () => {
  const address = $('.email a');
  const note = $('.email small');
  try {
    await navigator.clipboard.writeText(address.textContent);
    note.textContent = 'Email copied';
  } catch {
    const selection = window.getSelection();
    selection.selectAllChildren(address);
    note.textContent = 'Email selected. Use Copy to save it.';
  }
  clearTimeout(timeout);
  timeout = setTimeout(()=>note.textContent='',3500);
};
