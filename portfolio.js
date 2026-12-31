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
      <path class="highlight" pathLength="1" d="M205 169h166" stroke="#ffab7a" stroke-width="13"/>
      <circle cx="425" cy="99" r="38" stroke="#23201b" stroke-width="3"/><path class="checkmark" pathLength="1" d="m408 100 12 12 24-26" stroke="#23201b" stroke-width="5"/></g>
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
    <g transform="rotate(-13 320 165)" stroke-linejoin="round"><path id="track" pathLength="1" d="M-20 105H267Q309 104 311 146L310 184Q316 218 357 203L478 80Q510 51 525 90L577 246Q598 299 552 292L300 261Q260 259 227 225L120 140Q111 131 91 132H-21" stroke-width="14" stroke="#f54c35"/>
    <use class="racing-line" href="#track" stroke="#fff"/>
    <g class="racer"><circle r="13" fill="#fff"/></g>
    <g class="racer ahead"><circle r="13" fill="#ffdf47"/><circle r="22" stroke="#ffdf47" stroke-width="1.5"/></g>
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
    art: `<g class="links-illustration"><g transform="rotate(-32 320 165)" fill="none" stroke-width="32">
    <rect x="122" y="104" width="220" height="122" rx="61" stroke="#22211f"/>
    <rect x="298" y="104" width="220" height="122" rx="61" stroke="#ff6630"/>
    <path d="M320 118q44 47 0 94" stroke="#d4cfbf" stroke-width="46"/>
    <path d="M307 110q35 16 35 55t-35 55" stroke="#22211f"/>
    <path d="M329 112q11-8 30-8h49" stroke="#ff6630"/>
    </g></g><path class="link-rays" d="m490 197 14 22m-53-9 1 26m60-71 24 8M138 102l-12-22m54 10 2-26m-69 69-23-10" stroke="#211f1c" stroke-width="5"/>`
  },
  {
    title: "Store Management System",
    intro: "A responsive tool for managing stock, billing and sales records in one place.",
    stack: "Responsive web design, inventory management, sales tracking",
    question: "What information does a store need to handle day-to-day sales?",
    process: "I designed the application around three everyday tasks. Store staff can check inventory, create bills and review sales records in a single interface.",
    result: "A responsive layout keeps these tasks accessible across different screen sizes.",
    color: "#443e36",
    art: `<defs><g id="box"><path d="m0 0 88-45 88 45-88 45Z" fill="#fff5df"/><path d="m0 0 88 45v91L0 91Z" fill="#d2baa0"/><path d="m176 0-88 45v91l88-45Z" fill="#a98f73"/><path d="m40 -20 89 44v43l17-9V15L57-29Z" fill="#ff7142"/><path d="M17 64v18m6-15v18m9-14v18m5-16v18" stroke="#392d23" stroke-width="3"/></g></defs><use class="stock" href="#box" x="138" y="155"/><use class="stock" href="#box" x="326" y="155"/><use class="stock" href="#box" x="232" y="102"/>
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
    const rect = button.getBoundingClientRect();
    dialog.style.setProperty('--originX', rect.left + rect.width / 2 - innerWidth / 2 + 'px');
    dialog.style.setProperty('--originY', rect.top + rect.height / 2 - innerHeight / 2 + 'px');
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
const opening = $('.opening');
const hero = $('#home');
const progress = document.createElement('div');
progress.className = 'progress';
progress.setAttribute('aria-hidden', 'true');
header.append(progress);

const clamp = n => Math.max(0, Math.min(1, n));
function smooth(start, end, value) {
  const t = clamp((value - start) / (end - start));
  return t * t * (3 - 2 * t);
}

// Keep the moving dots on the same SVG curve as the circuit.
document.querySelectorAll('.racer').forEach(dot => {
  dot.style.offsetPath = 'path("' + $('#track').getAttribute('d') + '")';
});

// Measure before applying any transforms. Only translate horizontally so the
// original vertical anchors remain valid even when scrolling in reverse.
const slides = [...document.querySelectorAll(
  '.block .reveal, .certs li, .bio dl div, #contact .wrap > p, #contact .email, #contact .actions'
)];
const values = new WeakMap();
function setNumber(element, key, value) {
  const rounded = value.toFixed(4);
  const cache = values.get(element) || {};
  if (cache[key] === rounded) return;
  cache[key] = rounded;
  values.set(element, cache);
  element.style.setProperty(key, rounded);
}

let active, frame;
function update() {
  frame = null;
  const scroll = Math.max(0, window.scrollY);
  const limit = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  const desktop = innerWidth > 730;
  const end = scroll >= limit - 3;
  const here = end ? 'contact' : sections.filter(el =>
    el.getBoundingClientRect().top < innerHeight * .36
  ).pop()?.id || 'home';
  const n = clamp(scroll / hero.offsetHeight);
  const motion = !reduced.matches;
  const rowRects = motion ? slides.map(item => item.getBoundingClientRect()) : [];
  if (active !== here) {
    navLinks.forEach(a => a.hash === '#' + here
      ? a.setAttribute('aria-current','location')
      : a.removeAttribute('aria-current'));
    active = here;
  }
  header.classList.toggle('scrolled', scroll > 26);
  document.body.classList.toggle('motion', !reduced.matches);
  if (!motion) {
    setNumber(opening, '--n', 0);
    return;
  }
  progress.style.transform = 'scaleX(' + clamp(scroll / limit) + ')';

  // The centre of the transition belongs to the portrait. The bio takes
  // over on the other side once the portrait has passed the midpoint.
  setNumber(opening, '--n', n);
  setNumber(opening, '--cross', smooth(.16, .81, n));
  setNumber(opening, '--peak', smooth(.19, .46, n) * (1 - smooth(.5, .74, n)));
  setNumber(opening, '--leave', desktop ? smooth(.045, .4, n) : smooth(.48, .89, n));
  setNumber(opening, '--dock', desktop ? smooth(.05, .26, n) : 0);
  setNumber(opening, '--arrive', desktop ? 1 - smooth(.53, .86, n) : 1 - smooth(.04, .4, n));
  setNumber(opening, '--bio-text', desktop ? 1 - smooth(.57, .9, n) : 1 - smooth(.08, .45, n));

  setNumber(opening, '--mobile-peak', smooth(.06,.25,n) * (1-smooth(.27,.48,n)));
  setNumber(opening, '--split', smooth(.035,.24,n));
  setNumber(opening, '--lift', desktop ? 0 : Math.min(140, scroll * .62));
  // Retain keyboard access when the pointer targets have moved offstage.
  hero.classList.toggle('departed', desktop && n >= .4);
  hero.classList.toggle('undocked', desktop && n >= .26);
  rowRects.forEach(({top, height},i) => {
    const el = slides[i];
    const card = el.classList.contains('work');
    const distance = Math.min(card ? 360 : 245, innerHeight * (card ? .42 : .30));
    const enter = 1 - smooth(0, distance, innerHeight - top);
    // Start the exit when the top part has scrolled past the toolbar.
    const exit = smooth(0, Math.min(170, height * .75), 65 - top - height * .38);
    setNumber(el, '--out', end ? 0 : enter);
    setNumber(el, '--gone', exit);
    if (card) el.classList.toggle('playing', top < innerHeight - 50 && top > -height);
  });
}
function schedule() { if (!frame) frame = requestAnimationFrame(update); }
window.addEventListener('scroll', schedule, {passive:true});
window.addEventListener('resize', schedule);
window.addEventListener('pageshow', schedule);
reduced.addEventListener('change', schedule);
document.fonts.ready.then(schedule);
update();

const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
function tilt(el, event) {
  if (reduced.matches || !finePointer.matches) return;
  const rect = el.getBoundingClientRect();
  const target = el === hero ? opening : el;
  setNumber(target, '--x', 2 * (event.clientX - rect.left) / rect.width - 1);
  setNumber(target, '--y', 2 * (event.clientY - rect.top) / rect.height - 1);
}
for (const el of [hero, ...list.children]) {
  el.addEventListener('pointermove', event => tilt(el, event));
  el.addEventListener('pointerleave', () => {
    setNumber(el === hero ? opening : el, '--x', 0);
    setNumber(el === hero ? opening : el, '--y', 0);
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

// Reveal the original text without changing wrapping, selection or accessible names.
(() => {
 if (!window.Highlight || !window.CSS?.highlights || reduced.matches) return;
 const untyped=new Highlight();
 CSS.highlights.set('untyped',untyped);
 const first=$('h1 .name-line'), second=$('h1 .name-line+.name-line');
 const jobs=[];
 function type(el,duration,offset,group='home'){
   const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
   const chars=[], rhythm=[.97,.81,1.16,.89,1.05,.74,1.12,1.08];
   let node, sum=0;
   while(node=walker.nextNode()){
     for(let i=0;i<node.length;i++){
       const letter=node.data[i];
       sum+=/[,!]/.test(letter)?2.1:letter===' '?1.25:rhythm[chars.length%rhythm.length];
       chars.push({node,i,letter,at:sum});
     }
   }
   const pen=document.createElement('i');
   pen.className='caret';pen.setAttribute('aria-hidden','true');
   el.classList.add('printing');
   const tail=new Range(), glyph=new Range();
   const last=chars.at(-1);
   tail.setEnd(last.node,last.i+1);
   const mark=el===second;
   let line,prev=-1,lastWord,edges;
   if(el.tagName==='H2'){
     const firstLetter=chars[el.textContent.lastIndexOf(' ')+1];
     lastWord=new Range();
     lastWord.setStart(firstLetter.node,firstLetter.i);
     lastWord.setEnd(last.node,last.i);
     el.insertAdjacentHTML('beforeend','<svg class="flourish" aria-hidden="true" viewBox="0 0 180 17" preserveAspectRatio="none"><path pathLength="1" d="M2 12Q79 -1 177 5Q126 6 93 14"/></svg>');
     line=el.querySelector('.flourish');
   }
   function measure(){
     const area=el.getBoundingClientRect();
     if(mark){
       edges=chars.map(c=>{
         glyph.setStart(c.node,c.i);glyph.setEnd(c.node,c.i+1);
         return glyph.getBoundingClientRect().right-area.left;
       });
       edges.unshift(0);
     }
     if(line){
       const box=lastWord.getBoundingClientRect();
       line.style.left=(box.left-area.left)+'px';
       line.style.width=box.width+'px';
       line.style.top=(area.height-.052*parseFloat(getComputedStyle(el).fontSize))+'px';
     }
   }
   function draw(ms,force){
     if(force || prev===-1)measure();
     const f=clamp(ms/duration);
     let n=0;
     while(n<chars.length && chars[n].at<=f*sum+.0001)n++;
     const active=ms>=0 && n<chars.length;
     if(line)line.firstChild.style.strokeDashoffset=1-smooth(duration-40,duration+355,ms);
     if(!force && prev===n && active===pen.isConnected && !(active&&mark))return;
     prev=n;
     if(n===chars.length){
       untyped.delete(tail);pen.remove();
       if(mark)el.style.setProperty('--cut','0%');
       return;
     }
     const c=chars[n];
     tail.setStart(c.node,c.i);untyped.add(tail);
     if(!active){
       if(mark)el.style.setProperty('--cut','100%');
       pen.remove();return;
     }
     if(!pen.isConnected)el.append(pen);
     if(mark){
       // The leading edge anticipates the next character, like an angled marker.
       const from=chars[n-1]?.at||0, u=smooth(from,c.at,f*sum);
       const em=parseFloat(getComputedStyle(el).fontSize);
       const x=(edges[n]+(edges[n+1]-edges[n])*u);
       const length=el.offsetWidth+.223*em;
       el.style.setProperty('--cut',Math.max(0,length-x-(.1+.13*f)*em)+'px');
       pen.style.transform='translate('+ (x+.11*em*f)+'px,.017em)';
     }else{
       glyph.setStart(c.node,c.i);glyph.setEnd(c.node,c.i+1);
       const r=glyph.getBoundingClientRect(), area=el.getBoundingClientRect();
       pen.style.transform='translate('+(r.left-area.left+1)+'px,'+((r.top+r.bottom)*.5-area.top-pen.offsetHeight/2)+'px)';
     }
   }
   jobs.push({draw,el,group,offset,end:duration+(line?370:0)});
 }
 type($('.intro'),390,40);
 type(first,695,485);
 type(second,755,1250);
 type($('.role'),720,2080);
 type($('.headline p'),1160,2840);
 for(const el of document.querySelectorAll('main h2')){
   type(el,Math.min(855,el.textContent.length*54),0,el);
 }
 type($('.bio p'),1940,880,$('.bio h2'));
 let start=0,raf,dirty=true;
 const starts=new Map();
 function paint(now){
   let more=false;
   for(const job of jobs){
     const group=job.group;
     if(group!=='home'&&!starts.has(group)){
       const box=group.getBoundingClientRect();
       if(box.top<innerHeight*.84 && (group!==$('.bio h2')||scrollY>hero.offsetHeight*(innerWidth>730?.73:.32))){
         starts.set(group,now);
       }
     }
     const origin=group==='home'?start:starts.get(group);
     const age=reduced.matches?1e6:origin===undefined?-1:now-origin-job.offset;
     job.draw(age,dirty);
     if(origin!==undefined && age<job.end)more=true;
   }
   dirty=false;
   return more;
 }
 function tick(now){raf=0;if(paint(now))wake()}
 function wake(){if(!raf)raf=requestAnimationFrame(tick)}
 function refresh(){dirty=true;wake()}
 function restart(){start=performance.now();dirty=true;paint(start);wake()}
 window.addEventListener('resize',refresh);
 window.addEventListener('scroll',wake,{passive:true});
 document.fonts.ready.then(refresh);
 reduced.addEventListener('change',refresh);
 restart();
})();
