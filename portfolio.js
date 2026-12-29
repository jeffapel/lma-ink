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
    id:'liberty-and-law',ground:'#ffed74', date:'2017–2026',
    context:'I designed every issue of Liberty & Law, the Institute’s bimonthly newsletter, from 2017–2026, including its redesign. Each issue needed to feel familiar, even when the stories called for very different treatments.',
    detail:'The newsletter had about 35,000 subscribers. I built a consistent cover system and gave each inside story its own pace and visual treatment.',
    spreads:[
      {title:'First-Round Victory for Food Startups in Texas',fileKey:'llapr26food',page:8,images:['ll-april-2026-p8.jpg','ll-april-2026-p9.jpg'],alts:['April 2026 feature about Texas food startups with a strong display headline','April 2026 continuation page about Texas food startups'],source:'https://ij.org/wp-content/uploads/2026/03/LibertyLaw-2026-04-April-WEB.pdf#page=8',sourceLabel:'Read April 2026 issue'},
      ['April 2025 cover','llapr',1,'A family portrait with a gold Granted headline'],
      {title:'Righting a Wrong-House Raid',fileKey:'lljune24',page:10,images:['ll-june-2024-p10.jpg','ll-june-2024-p11.jpg'],alts:['June 2024 feature opener with a large headline and a story about a mistaken police raid','June 2024 feature continuation with a wide photograph and compact editorial text'],source:'work/libertylaw-2024-06.pdf#page=10',sourceLabel:'Read June 2024 issue'},
      ['December 2025 feature','ll25',4,'A woman seated by the sea below a red headline','A second portrait over the same coastline'],
      ['Taking Flight','ll25',8,'An airport portrait above an angled headline','A matching diagonal photo treatment'],
      ['Dissent','ll26',10,'Large orange type set in a blue frame','A portrait of the subject beside a vehicle'],
      ['Mobile beauty businesses','ll26',12,'Script lettering above a photograph of a mobile salon','A column layout with a circular portrait'],
      ['Sunshine State Shakedown','llfeb26',8,'A home and lawn with a multicolor overlay','A matching green accent anchors the article'],
      ['Oklahoma feature','apr26',12,'A full-page portrait introducing the story','A series of details from the case'],
      ['December 2024 cover','lldec',1,'A portrait of Chip Mellor beside a strip of archival photographs'],
      ['February 2025 cover','llfeb',1,'A portrait by the water with the headline Government Snooping'],
      ['August 2025 cover','llaug',1,'A group celebrating a Supreme Court victory'],
      ['December 2025 cover','ll25',1,'A seaside portrait with a Victory headline'],
      ['February 2026 cover','llfeb26',1,'A couple outside their home'],
      ['April 2026 cover','apr26',1,'Portrait of a man in front of a stop sign in Brookside'],
      ['December 2026 cover','ll26',1,'A man in a blue shirt above a Victory headline'],
      {title:'Unanimous Supreme Court Victory',fileKey:'llaug25',page:4,images:['ll-august-2025-p4.jpg','ll-august-2025-p5.jpg'],alts:['August 2025 feature opener with a large victory headline and portraits','August 2025 continuation page with a large photograph and editorial text'],source:'https://ij.org/wp-content/uploads/2025/07/LibertyLaw-2025-08-August-WEB.pdf#page=4',sourceLabel:'Read August 2025 issue'},
      {title:'The Fourth Amendment Is Back on the Jobsite in Alabama',fileKey:'lldec26job',page:6,images:['ll-december-2026-p6.jpg','ll-december-2026-p7.jpg'],alts:['December 2026 Alabama jobsite feature opener','December 2026 Alabama jobsite feature continuation'],source:'https://ij.org/wp-content/uploads/2026/09/LibertyLaw-2026-12-December-WEB.pdf#page=6',sourceLabel:'Read December 2026 issue'},
    ]
  },
  {
    id:'policing-for-profit',ground:'#94dbf3',date:'2026',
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
    id:'unaccountable',ground:'#f9a4cf',date:'2024',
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
    id:'license-to-work',ground:'#f4abd2',date:'2022',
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
    id:'campaign-mail',ground:'#8cd8ef',date:'2026',client:'California elections',mail:true,
    context:'For California’s 2026 elections, I designed dozens of two-sided mailers. The format makes a clear hierarchy especially important. A name, a photograph, and a headline all compete for the same few inches.',
    detail:'These pieces show how I paired the two sides. The large type and photography carry through to the address side, where the design also has to accommodate postage and disclosures.',
    spreads:[
      {title:'Jose Ugarte · Housing · Both sides',fileKey:'la9',page:2,images:['la9-1.webp','la9-2.webp'],alts:['Reverse of the Jose Ugarte housing mailer with the “The Plan” headline and production notice','Front of the Jose Ugarte housing mailer with a large housing headline and group portrait'],wide:true,stacked:true,source:'work/campaign-mail.pdf#page=12',sourceLabel:'View mail samples'},
      ['Tim Gaspar · Jobs','la3',2,'A group portrait with a green background'],
      ['Tim Gaspar · Jobs · Address side','la3',1,'A wide portrait and a white address panel'],
      ['Andrae Gonzales','caa',1,'A lime headline and a full-bleed photograph'],
      ['Andrae Gonzales · Reverse','caa',2,'A monochrome photograph with red lettering'],
      ...["Oscar Ortiz", "Fatima for Assembly", "Jacqui Irwin · Public safety", "Jacqui Irwin · Reproductive freedom", "Jacqui Irwin · Immigration", "Tim Gaspar · City Hall", "Megan Kerr", "Dr. Joni Ricks-Oddie", "Anne Kepner", "San Francisco · Proposition D"].map((title,i)=>[title,'mailers',i+1,'Two sides of a 2026 campaign mailer featuring '+title])
    ]
  },
  {
    id:'striving-for-better-care',ground:'#fff08a',date:'2023',
    context:'This review of Kentucky’s healthcare regulations asks readers to follow a complicated approval process. I designed the report around a practical question. What happens at each step?',
    detail:'A flowchart gives the process its own space beside the text. Across the 44 pages, blue section headers help readers move between the overview, the findings, and the appendix.',
    spreads:[
      ['Report cover','care',1,'Orange title and blue hexagons on the report cover'],
      ['Executive summary','care',4,'An opening summary with an orange subhead','Key takeaways and a healthcare photograph'],
      ['Application process','care',12,'A color-coded flowchart beside the text','Three blocks explain stages in the process'],
      ['Chart comparisons','care',20,'Teal and orange bars with a consistent key','A pair of related charts']
    ]
  },
  {
    id:'innovate-local',ground:'#eaf2f4',client:'Institute for Justice',
    context:'A policy hackathon identity built around a direct question: how can cities make room for more local entrepreneurs?',
    detail:'The project pairs a compact civic logo with a wide event banner, using a clear city motif and a bright orange message.',
    spreads:[
      {title:'Innovate Local event banner',images:['innovate-local-header.png'],alts:['Wide Innovate Local policy hackathon banner with a city illustration and orange headline'],wide:true},
      {title:'Light and dark logo versions',images:['innovate-local-logo-light.png','innovate-local-logo-dark.png'],alts:['Innovate Local logo on a light background','Single-color Innovate Local logo for a dark background']}
    ]
  },
  {
    id:'save-burnet-road',ground:'#f0f3ed',client:'Institute for Justice',
    context:'A visual identity for a community campaign to protect Burnet Road.',
    detail:'The identity moves between horizontal and vertical formats, with a related shirt graphic for campaign use.',
    spreads:[
      {title:'Campaign shirts',images:['save-burnet-shirts.png'],alts:['Three people wearing Save Burnet Road campaign shirts']},
      {title:'Logo variations',images:['save-burnet-horizontal.png','save-burnet-vertical.png'],alts:['Horizontal Save Burnet Road campaign mark','Vertical Save Burnet Road campaign mark'],separated:true}
    ]
  },
  {
    id:'puerto-rico-billboard',ground:'#dbe9f5',client:'Institute for Justice',date:'2020',
    context:'A Spanish-language billboard design for a Puerto Rico campaign.',
    detail:'The roadside mockup shows the message at scale, paired with a strong orange field and bold black lettering.',
    source:'work/puerto-rico-billboard-art.pdf',sourceLabel:'Open billboard artwork',
    spreads:[
      {title:'Puerto Rico billboard',images:['puerto-rico-billboard-mockup.png'],alts:['Spanish-language Puerto Rico billboard shown in a roadside mockup'],wide:true,source:'work/puerto-rico-billboard-art.pdf',sourceLabel:'Open billboard artwork'}
    ]
  },
  {
    id:'podcast-artwork',ground:'#d7efed',client:'Institute for Justice',
    context:'Four separate podcasts, each with its own identity. I designed the logo for each show: Short Circuit, Unpublished Opinions, Bound by Oath, and Deep Dive.',
    detail:'The wide “Podcasts by the Institute for Justice” graphic is for the YouTube page. Deep Dive’s cartoon YouTube thumbnails were designed so the illustrations could be animated easily in podcast videos.',
    spreads:[
      {title:'YouTube page artwork',images:['podcast-channel-banner.png'],alts:['Wide Podcasts by the Institute for Justice graphic with three show logos, made for the YouTube page'],wide:true},
      {title:'Short Circuit logo',images:['podcast-short-circuit.png'],alts:['Short Circuit podcast logo']},
      {title:'Unpublished Opinions logo',images:['podcast-unpublished-opinions.png'],alts:['Unpublished Opinions podcast logo']},
      {title:'Bound by Oath logo',images:['podcast-bound-by-oath.png'],alts:['Bound by Oath podcast logo']},
      {title:'Deep Dive logo',images:['podcast-deep-dive.png'],alts:['Deep Dive podcast logo']},
      {title:'Deep Dive YouTube thumbnails',images:['podcast-deep-dive-bitcoin.png','podcast-deep-dive-teletherapy.png'],alts:['Deep Dive cartoon YouTube thumbnail about Bitcoin, designed for easy animation','Deep Dive cartoon YouTube thumbnail about teletherapy, designed for easy animation']},
      {title:'More Deep Dive YouTube thumbnails',images:['podcast-deep-dive-pasco.png','podcast-deep-dive-knoxville.png'],alts:['Deep Dive cartoon YouTube thumbnail about Pasco, designed for easy animation','Deep Dive cartoon YouTube thumbnail about Knoxville, designed for easy animation']}
    ]
  }
];
const projectOrder=['liberty-and-law','license-to-work','campaign-mail','save-burnet-road','innovate-local','podcast-artwork','policing-for-profit','striving-for-better-care','unaccountable','puerto-rico-billboard'];
projects.sort((a,b)=>projectOrder.indexOf(a.id)-projectOrder.indexOf(b.id));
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
  const layout=layouts[spread], custom=!Array.isArray(layout);
  let title,file,number,alts,imagePaths;
  if(custom){ title=layout.title; file=layout.fileKey; number=layout.page; alts=layout.alts||[]; imagePaths=layout.images; }
  else { [title,file,number,...alts]=layout; imagePaths=alts.map((_,i)=>file+'-'+(number+i)+'.webp'); }
  const images = imagePaths.map((path,i)=>{
    const image = new Image();
    image.src = 'work/' + path;
    image.alt = alts[i]||title;
    return image;
  });
  pages.replaceChildren(...images);
  pages.setAttribute('aria-label','Enlarge ' + title);
  const position = document.createElement('span');
  position.textContent=(spread+1) + ' / ' + layouts.length;
  $('.caption').replaceChildren(position,' ',title);
  const source=$('.source'), wide=custom ? !!layout.wide : ['la9','la3','caa'].includes(file);
  pages.classList.toggle('wide',wide);
  pages.classList.toggle('separated',custom&&!!layout.separated);
  pages.classList.toggle('stacked',custom&&!!layout.stacked);
  $('.expanded').classList.toggle('wide',wide);
  $('.expanded').classList.toggle('separated',custom&&!!layout.separated);
  $('.expanded').classList.toggle('stacked',custom&&!!layout.stacked);
  if(custom) {
    source.hidden=!layout.source;
    if(layout.source){ source.href=layout.source; source.firstChild.textContent=(layout.sourceLabel||'View source')+' '; }
    else source.removeAttribute('href');
  } else if(projects[project].mail) {
    source.hidden=false;
    source.href='work/campaign-mail.pdf#page='+({la9:10,la3:12,caa:14,mailers:0}[file]+number);
    source.firstChild.textContent='View mail samples ';
  } else {
    source.hidden=false;
    source.href='https://ij.org/wp-content/uploads/'+publications[file]+'#page='+number;
    source.firstChild.textContent='View publication ';
  }
  if (zoom.open) refreshZoom();
}
function showProject(index,initial=0) {
  project=index;
  const data=projects[index],card=cards[index];
  $('#project-title').innerHTML=card.querySelector('h3').innerHTML;
  $('#project-label').textContent='Selected work   /   0'+(index+1);
  $('.client').textContent=(data.client||'Institute for Justice')+(data.date?', '+data.date:'');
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
  const matches=spread=>Array.isArray(spread)?file===spread[1]&&Number(page)===spread[2]:file===spread.fileKey&&Number(page)===spread.page;
  const projectIndex=projects.findIndex(p=>p.spreads.some(matches));
  if (projectIndex<0) return;
  const initial=projects[projectIndex].spreads.findIndex(matches);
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
