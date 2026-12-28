const publications = {
  llfeb:'2025/01/LibertyLaw-2025-02-February-WEB.pdf',
  lldec:'2024/12/LibertyLaw-2024Dec.pdf',
  apr26:'2026/03/LibertyLaw-2026-04-April-WEB.pdf',
  license:'2022/09/LTW3-11-22-2022.pdf',
  care:'2023/08/Kentucky-CON-Report-Aug.-2023.pdf',
  llapr: '2025/03/LibertyLaw-2025-04-April-WEB.pdf',
  llaug: '2025/07/LibertyLaw-2025-08-August-WEB.pdf',
  ll25: '2025/11/LibertyLaw-2025-12-December-WEB.pdf',
  llfeb26: '2026/01/LibertyLaw-2026-02-February-WEB.pdf',
  ll26: '2026/09/LibertyLaw-2026-12-December-WEB.pdf',
  pfp: '2026/01/PfP4-WEB.pdf',
  ua: '2023/11/Unaccountable-qualified-immunity-web.pdf',
};
const projects = [
  {
    ground:'#94dbf3',date:'2026',
    context:'How do you put civil forfeiture on a cover? For the fourth edition of Policing for Profit, I set a red “Seized” stamp across the text of the Bill of Rights.',
    detail:'Inside the 228-page report, I gave each state a two-page spread. A reader comparing Arizona with Minnesota can find the state grade, revenue figures, and legal process in the same three places.',
    spreads:[
      ['Fourth edition cover','pfp',1,'A red “Seized” stamp over a handwritten document'],
      ['Grading state laws','pfp',12,'A section heading and two columns of text','A blue map comparing state laws'],
      ['A case in context','pfp',30,'A portrait of Linda Martin alongside the text','Reproduction of a seizure notice'],
      ['Arizona profile','pfp',84,'Arizona’s grade and table of forfeiture revenue','A flowchart, median value, and three pie charts'],
      ['Minnesota profile','pfp',126,'Minnesota’s grade, reforms and revenue figures','A branching flowchart and four graphics about seized property']
    ]
  },
  {
    ground:'#ffed74', date:'2024–2026',
    context:'I led the redesign of Liberty & Law, the Institute’s bimonthly newsletter, and later directed its design. Each issue needed to feel familiar, even when the stories called for very different treatments.',
    detail:'The masthead stays in the same corner. Inside, I let each story set the pace. A photograph stretches across both pages of one feature. In another, a single word, “Dissent,” takes over the headline.',
    spreads:[
      ['December 2025 feature','ll25',4,'A woman seated by the sea below a red headline','A second portrait over the same coastline'],
      ['Taking Flight','ll25',8,'An airport portrait above an angled headline','A matching diagonal photo treatment'],
      ['Dissent','ll26',10,'Large orange type set in a blue frame','A portrait of the subject beside a vehicle'],
      ['Mobile beauty businesses','ll26',12,'Script lettering above a photograph of a mobile salon','A column layout with a circular portrait'],
      ['Sunshine State Shakedown','llfeb26',8,'A home and lawn with a multicolor overlay','A matching green accent anchors the article'],
      ['Oklahoma feature','apr26',12,'A full-page portrait introducing the story','A series of details from the case'],
      ['December 2024 cover','lldec',1,'A portrait of Chip Mellor beside a strip of archival photographs'],
      ['February 2025 cover','llfeb',1,'A portrait by the water with the headline Government Snooping'],
      ['April 2025 cover','llapr',1,'A family portrait with a gold Granted headline'],
      ['August 2025 cover','llaug',1,'A group celebrating a Supreme Court victory'],
      ['December 2025 cover','ll25',1,'A seaside portrait with a Victory headline'],
      ['February 2026 cover','llfeb26',1,'A couple outside their home'],
      ['April 2026 cover','apr26',1,'Portrait of a man in front of a stop sign in Brookside'],
      ['December 2026 cover','ll26',1,'A man in a blue shirt above a Victory headline']
    ]
  },
  {
    ground:'#f9a4cf',date:'2024',
    context:'This 60-page study of qualified immunity moves between individual stories and the outcomes of federal appeals. I designed the print layout so readers could follow both.',
    detail:'Deep green bands signal a new section. Mint highlights draw out the key findings, and a contrasting orange makes it easier to follow a category from a chart to a more detailed diagram.',
    spreads:[
      ['Report cover','ua',1,'A dark umbrella obscures a figure on a green cover'],
      ['Appeals by circuit','ua',18,'A forest green section heading and court-by-court bar chart','An appeals timeline and overlapping circles for the defendant groups'],
      ['How long cases take','ua',20,'A bar chart of alleged constitutional violations','A green and orange timeline above two stacked bars'],
      ['Appeals data','ua',22,'Green bar charts showing case outcomes','A ring chart with contrasting segments and a bar chart'],
      ['Following the outcomes','ua',24,'An orange and green diagram of case outcomes','The discussion begins with a green header'],
      ['First Amendment cases','ua',26,'A pair of ring charts compares retaliation claims','A pull quote above a portrait beside the text']
    ]
  },
  {
    ground:'#f4abd2',date:'2022',
    context:'The print edition of License to Work runs to 246 pages. With so much material, readers need to be able to open the book at a single occupation and immediately understand its licensing requirements.',
    detail:'I used gold bands to separate the occupations and paired maps with the same set of figures in each entry. Earlier in the report, muted backgrounds distinguish the explanations from the primary data.',
    spreads:[
      ['Third edition cover','license',1,'A barber pole and gold title on a photographic cover'],
      ['Opening pages','license',4,'Table of contents with gold rule','Executive summary over a photograph'],
      ['Reading the rankings','license',32,'An illustrated guide to the rankings','Examples on a gold background'],
      ['Patterns in the data','license',40,'A descending series of red bars','State comparisons on a scatter plot'],
      ['Occupation profiles','license',202,'Maps and requirements for two professions','Profiles of psychiatric aides and technicians']
    ]
  },
  {
    ground:'#8cd8ef',date:'2026',client:'California elections',mail:true,
    context:'For California’s 2026 elections, I designed dozens of two-sided mailers. The format makes a clear hierarchy especially important. A name, a photograph, and a headline all compete for the same few inches.',
    detail:'These pieces show how I paired the two sides. The large type and photography carry through to the address side, where the design also has to accommodate postage and disclosures.',
    spreads:[
      ['Jose Ugarte · Housing','la9',2,'A large headline over a group portrait'],
      ['Jose Ugarte · Housing · Address side','la9',1,'A rolled blueprint and orange headline'],
      ['Tim Gaspar · Jobs','la3',2,'A group portrait with a green background'],
      ['Tim Gaspar · Jobs · Address side','la3',1,'A wide portrait and a white address panel'],
      ['Andrae Gonzales','caa',1,'A lime headline and a full-bleed photograph'],
      ['Andrae Gonzales · Reverse','caa',2,'A monochrome photograph with red lettering'],
      ...["Oscar Ortiz", "Fatima for Assembly", "Jacqui Irwin · Public safety", "Jacqui Irwin · Reproductive freedom", "Jacqui Irwin · Immigration", "Tim Gaspar · City Hall", "Megan Kerr", "Dr. Joni Ricks-Oddie", "Anne Kepner", "San Francisco · Proposition D"].map((title,i)=>[title,'mailers',i+1,'Two sides of a 2026 campaign mailer featuring '+title])
    ]
  },
  {
    ground:'#fff08a',date:'2023',
    context:'This review of Kentucky’s healthcare regulations asks readers to follow a complicated approval process. I designed the report around a practical question. What happens at each step?',
    detail:'A flowchart gives the process its own space beside the text. Across the 44 pages, blue section headers help readers move between the overview, the findings, and the appendix.',
    spreads:[
      ['Report cover','care',1,'Orange title and blue hexagons on the report cover'],
      ['Executive summary','care',4,'An opening summary with an orange subhead','Key takeaways and a healthcare photograph'],
      ['Application process','care',12,'A color-coded flowchart beside the text','Three blocks explain stages in the process'],
      ['Chart comparisons','care',20,'Teal and orange bars with a consistent key','A pair of related charts']
    ]
  }
];
const $ = selector => document.querySelector(selector);
const cards = [...document.querySelectorAll('.piece')];
const buttons = [...document.querySelectorAll('.toggle button')];
const reader = $('#reader'), zoom = $('#zoom'), pages = $('.pages');
let project=0, spread=0;
buttons.forEach(button => button.addEventListener('click', () => {
  $('.pieces').classList.toggle('list',button.dataset.mode==='list');
  buttons.forEach(item => item.setAttribute('aria-pressed',String(item===button)));
}));

function showSpread(index) {
  const layouts = projects[project].spreads;
  spread = (index + layouts.length) % layouts.length;
  const [title,file,number,...alts] = layouts[spread];
  const images = alts.map((alt,i)=>{
    const image = new Image();
    image.src = 'work/' + file + '-' + (number+i) + '.webp';
    image.alt = alt;
    return image;
  });
  pages.replaceChildren(...images);
  pages.setAttribute('aria-label','Enlarge ' + title);
  const position = document.createElement('span');
  position.textContent=(spread+1) + ' / ' + layouts.length;
  $('.caption').replaceChildren(position,' ',title);
  const source=$('.source'), wide=['la9','la3','caa'].includes(file);
  pages.classList.toggle('wide',wide);
  $('.expanded').classList.toggle('wide',wide);
  if(projects[project].mail) {
    source.href='work/campaign-mail.pdf#page='+({la9:10,la3:12,caa:14,mailers:0}[file]+number);
    source.firstChild.textContent='View mail samples ';
  } else {
    source.href='https://ij.org/wp-content/uploads/'+publications[file]+'#page='+number;
    source.firstChild.textContent='View publication ';
  }
  if (zoom.open) refreshZoom();
}
function showProject(index,initial=0) {
  project=index;
  const data=projects[index],card=cards[index];
  $('#project-title').textContent=card.querySelector('h3').textContent;
  $('#project-label').textContent='Selected work   /   0'+(index+1);
  $('.client').textContent=(data.client||'Institute for Justice')+', '+data.date;
  $('.context').textContent=data.context;
  $('.detail').textContent=data.detail;
  $('.discipline').textContent=card.querySelector('span').textContent;
  reader.style.setProperty('--ground',data.ground);
  showSpread(initial);
  if (!reader.open) reader.showModal();
  reader.scrollTop=0;
}
function route() {
  const index = cards.findIndex(card => card.hash===location.hash);
  zoom.close();
  if (index!==-1) showProject(index,history.state?.initial||0);
  else reader.close();
}
function exitReader() {
  if (history.state?.fromGallery) history.back();
  else {
    history.replaceState(null,'','#work');
    reader.close();
    $('#work').scrollIntoView();
  }
}
cards.forEach((card,i)=>{
  card.setAttribute('href','#'+card.dataset.project);
  card.setAttribute('aria-haspopup','dialog');
  card.addEventListener('click',e=>{
    if (e.metaKey||e.ctrlKey||e.altKey||e.shiftKey) return;
    e.preventDefault();
    history.pushState({fromGallery:true},'',card.hash);
    showProject(i);
  });
});
document.querySelectorAll('.catalog a[data-file]').forEach(link=>{
  const {file,page}=link.dataset;
  const projectIndex=projects.findIndex(p=>p.spreads.some(([,f,n])=>file===f&&Number(page)===n));
  if (projectIndex<0) return;
  const initial=projects[projectIndex].spreads.findIndex(([,f,n])=>file===f&&Number(page)===n);
  link.setAttribute('aria-haspopup','dialog');
  link.addEventListener('click',e=>{
    if (e.metaKey||e.ctrlKey||e.altKey||e.shiftKey) return;
    e.preventDefault();
    history.pushState({fromGallery:true,initial},'',cards[projectIndex].hash);
    showProject(projectIndex,initial);
  });
});
window.addEventListener('popstate',route);
window.addEventListener('hashchange',()=> {
  if (cards.some(card=>card.hash===location.hash) && !reader.open) route();
});
$('.exit').addEventListener('click',exitReader);
reader.addEventListener('cancel',e=>{ e.preventDefault();exitReader() });
reader.addEventListener('click',e=>{ if(e.target===reader) exitReader() });
$('.another').addEventListener('click',()=>{
  const next=(project+1)%cards.length;
  history.replaceState(history.state,'',cards[next].hash);
  showProject(next);
  $('.exit').focus({preventScroll:true});
});
$('.next').addEventListener('click',()=>showSpread(spread+1));
$('.prev').addEventListener('click',()=>showSpread(spread-1));
function refreshZoom() {
  $('.expanded').replaceChildren(...Array.from(pages.children,image=>image.cloneNode()));
  zoom.scrollTop=0;
}
pages.addEventListener('click',()=>{
  refreshZoom();
  zoom.showModal();
  zoom.scrollTop=0;
});
zoom.addEventListener('click',()=>zoom.close());
document.addEventListener('keydown',e=>{
  if (!reader.open || e.ctrlKey || e.metaKey || e.altKey) return;
  if(e.key==='ArrowRight'||e.key==='ArrowLeft') {
    e.preventDefault();
    showSpread(spread+(e.key==='ArrowRight'?1:-1));
  }
});
let start;
pages.addEventListener('touchstart', e=>{start=e.touches.length===1 ? e.touches[0] : null},{passive:true});
pages.addEventListener('touchend', e=>{
  if(!start) return;
  const dx=e.changedTouches[0].clientX-start.clientX, dy=e.changedTouches[0].clientY-start.clientY;
  if(Math.abs(dx)>50 && Math.abs(dx)>Math.abs(dy)*1.5){
    e.preventDefault();
    showSpread(spread+(dx<0?1:-1));
  }
  start=null;
},{passive:false});
route();
