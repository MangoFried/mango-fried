// 스크롤 또는 마우스가 움직일 때만 배경을 갱신합니다.
function addLights(section) {
  const layer = document.createElement('div');
  layer.className = 'glow-layer';
  layer.setAttribute('aria-hidden','true');
  section.prepend(layer);
  for(let i=0;i<24;i++){
    const dot = document.createElement('i');
    const size = i%6===0 ? 44 : 8+i%5*3;
    dot.style.cssText = 'width:'+size+'px;height:'+size+'px;left:'+((i*37+4)%99)+'%;top:'+((i*53+7)%98)+'%;color:'+['#43eee8','#9382ff','#4399ff'][i%3];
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
    Array.from(layer.children).forEach((dot,i)=>{
      const depth=(i%5+1)/5;
      dot.style.transform='translate('+offsetX*depth+'px,'+(offsetY-box.top*.09)*depth+'px)';
    });
  }
}
function scheduleLights(){
  if(!frame && !matchMedia('(prefers-reduced-motion: reduce)').matches) frame=requestAnimationFrame(moveLights);
}
window.addEventListener('pointermove',event=>{
  if(event.pointerType==='touch')return;
  offsetX=(event.clientX/innerWidth-.5)*44;
  offsetY=(event.clientY/innerHeight-.5)*34;
  scheduleLights();
});
window.addEventListener('scroll',scheduleLights,{passive:true});
scheduleLights();
