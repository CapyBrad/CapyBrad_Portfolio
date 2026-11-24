/* Edit project content here. Keep ids in the same order as the cards. */
const PROJECTS={
 'lumen':{title:'LUMEN',tags:['Wireless Sensor Network','Edge AI','Computer Vision'],
  github:'https://github.com/capybrad/lumen',
  desc:['LUMEN stands for <b>Lane-Use Monitoring for Event Notification</b>: An Integrated Sensor and Computer Vision-Based System for Rural Blind Curves Lane Safety Enhancement and Accident Detection. It\u2019s our capstone project for the final year.',
        'Its subnodes are equipped with a <b>24 GHz millimeter-wave radar</b> for vehicle detection, using <b>ESP32 microcontrollers</b>. Its main node is powered by a <b>Raspberry Pi 5</b> with a wide-angle day/night camera, running a custom <b>YOLOv8n</b> computer vision model. All nodes are interconnected through <b>433 MHz transceiver modules</b>, and the entire system is <b>solar powered</b>.'],
  images:[['assets/lumen-1.jpg','Team beside the LUMEN nodes'],['assets/lumen-2.jpg','Team beside the LUMEN nodes']]},
  'arduino-kit':{title:'ARDUINO TRAINING KIT',tags:['Arduino','Learning Kit','Embedded Systems Education'],
  github:'https://github.com/CapyBrad/Arduino-Training-Kit.git',
  desc:['A modular <b>Arduino-based hardware learning kit</b> with fundamental sensors, modules, and documentation, built to streamline practical engineering education. Includes a custom-designed PCB.'],
  images:[['assets/arduino-kit-1.jpg','Arduino training kit'],['assets/arduino-kit-2.jpg','Arduino training kit PCB']],
  videos:[{youtube:'OVmSbD_2BTU', title:'Arduino Training Kit Demo'}]},
 'stm32-tetris':{title:'BLUE PILL GAME CONSOLE',tags:['Custom PCB','STM32','Game Console Prototype'],
  github:'https://github.com/CapyBrad/STM32-Blue-Pill-Game-Console.git',
  desc:['A DIY game console based on <b>STM32 Blue Pill</b> with an <b>SSD1306 OLED</b> display. The board has 32 KB of flash, so a custom minimal I2C driver (<b>SSD1306Mini</b>) replaces the Adafruit display libraries to fit.'],
  images:[['assets/tetris-1.jpg','Tetris console running'],['assets/tetris-2.jpg','Tetris console wiring']]}
};

const $=s=>document.querySelector(s);
const modal=$('#modal'),dialog=$('.dialog');
let current=null,opener=null;

function render(id){
  const p=PROJECTS[id];current=id;
  $('#pop-title').textContent=p.title;
  $('.tags').innerHTML=p.tags.map(t=>'<li>'+t+'</li>').join('');
  $('.desc').innerHTML=p.desc.map(t=>'<p>'+t+'</p>').join('');
  $('.gh').href=p.github;
  $('.gallery').replaceChildren(...p.images.map(([src,alt])=>{
    const f=document.createElement('div');f.className='frame';
    f.innerHTML=['h t','h b','v l','v r'].map(c=>'<span class="m '+c+'" aria-hidden="true"></span>').join('');
    const i=new Image();i.src=src;i.alt=alt;i.onerror=()=>f.remove();f.prepend(i);return f}));
  history.replaceState(null,'','#'+id);
  modal.scrollTop=0;
  $('.videos').replaceChildren(...(p.videos||[]).map(v=>{
  const box=document.createElement('div');box.className='video';
  if(v.youtube){
    const f=document.createElement('iframe');
    f.src='https://www.youtube-nocookie.com/embed/'+v.youtube;
    f.title=v.title||p.title+' video';f.loading='lazy';f.allowFullscreen=true;
    box.append(f);
  }else{
    const m=document.createElement('video');
    m.src=v.src;m.controls=true;m.preload='metadata';m.playsInline=true;
    box.append(m);
  }
  return box;
}));
}
function open(id,from){opener=from||null;render(id);modal.hidden=false;document.body.style.overflow='hidden';$('.close').focus()}
function close(){modal.hidden=true;document.body.style.overflow='';$('.videos').replaceChildren();history.replaceState(null,'','#projects');if(opener)opener.focus()}

document.querySelectorAll('[data-project]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();open(a.dataset.project,a)}));
$('.close').onclick=close;
modal.addEventListener('click',e=>{if(e.target===modal)close()});
document.addEventListener('keydown',e=>{
  if(modal.hidden)return;
  if(e.key==='Escape')close();
  else if(e.key==='Tab'){
    const f=[...dialog.querySelectorAll('button,a[href]')],a=f[0],z=f[f.length-1];
    if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}
    else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}
  }
});
if(PROJECTS[location.hash.slice(1)])open(location.hash.slice(1));
