// 스크롤 또는 마우스가 움직일 때만 배경을 갱신합니다.
function addLights(section) {
  const layer = document.createElement('div');
  layer.className = 'glow-layer';
  layer.setAttribute('aria-hidden','true');
  section.prepend(layer);
  const contact = section.id === 'contact';
  const desktop = innerWidth > 768 && !contact;
  for(let i=0;i<(desktop ? 38 : 24);i++){
    const dot = document.createElement('i');
    const size = desktop ? (i%5===0 ? 55 : 12+i%4*4) : i%6===0 ? 44 : 8+i%5*3;
    dot.style.cssText = 'width:'+size+'px;height:'+size+'px;left:'+((i*37+4)%99)+'%;top:'+((contact ? i*53+7 : i*43+i*i+7)%98)+'%;color:'+['#43eee8','#9382ff','#4399ff'][i%3];
    layer.append(dot);
  }
  return layer;
}
const layers = Array.from(document.querySelectorAll('#home,#skills,#work,#contact'),addLights);
let offsetX=0,offsetY=0,frame=0;
function moveLights(){
  frame=0;
  for(const layer of layers){
    const box=layer.getBoundingClientRect();
    if(box.bottom<0 || box.top>innerHeight) continue;
    const contact = layer.parentElement.id === 'contact';
    const x = contact ? offsetX * 44 / 98 : offsetX;
    const y = contact ? offsetY * 34 / 74 : offsetY;
    Array.from(layer.children).forEach((dot,i)=>{
      const depth=(i%5+1)/5;
      dot.style.transform='translate('+x*depth+'px,'+(y-box.top*.09)*depth+'px)';
    });
  }
}
function scheduleLights(){
  if(!frame && !matchMedia('(prefers-reduced-motion: reduce)').matches) frame=requestAnimationFrame(moveLights);
}
window.addEventListener('pointermove',event=>{
  if(event.pointerType==='touch')return;
  offsetX=(event.clientX/innerWidth-.5)*98;
  offsetY=(event.clientY/innerHeight-.5)*74;
  scheduleLights();
});
window.addEventListener('scroll',scheduleLights,{passive:true});
scheduleLights();
