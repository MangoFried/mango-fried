// 어두운 섹션 안에만 구슬을 만듭니다.
const desktop = matchMedia('(min-width: 769px)');
const sections = document.querySelectorAll('#home, #skills, #work, #contact');
const colors = ['#59e5fa', '#c282ff', '#819bff'];
const layers = [];
let mouseX = 0;
let mouseY = 0;
let frame = 0;
function addLights(section) {
  const layer = document.createElement('div');
  layer.className = 'glow-layer';
  layer.setAttribute('aria-hidden', 'true');
  section.prepend(layer);
  layers.push(layer);
}
sections.forEach(addLights);

// 먼 점광원부터 가까운 빛까지. 스크롤해도 배치와 밝기는 유지합니다.
const planes = [
  [42, 18, 2, 6, .48, .80, .055],
  [20, 10, 7, 16, .42, .71, .12],
  [11, 5, 17, 38, .37, .66, .20],
  [5, 3, 44, 96, .28, .49, .28],
  [2, 2, 155, 310, .18, .29, .34]
];
function drawLights() {
  layers.forEach((layer, sectionIndex) => {
    let seed = 2739 + sectionIndex * 1201;
    function random() {
      seed = (Math.imul(seed,1664525)+1013904223) >>> 0;
      return seed / 4294967296;
    }
    layer.replaceChildren();
    planes.forEach(([wide, narrow, min, max, low, high],level) => {
      const group = document.createElement('div');
      group.className = 'orb-plane';
      const count = desktop.matches ? wide : narrow;
      for(let i=0; i<count; i++) {
        const dot = document.createElement('i');
        const size = (min + random()*(max-min)) * (!desktop.matches && level>2 ? .6 : 1);
        const edge = (i + sectionIndex) % 2;
        const x = level>=3 ? (edge ? 94 : 6) + random()*10-5 : 1+random()*98;
        const y = level===4 ? 29+42*i+random()*7 : 6+(i+random())/count*88;
        Object.assign(dot.style,{
          width:size+'px',height:size+'px',left:x+'%',top:y+'%',
          transform:'translate(-50%,-50%)',color:colors[(i+sectionIndex+level)%3],
          opacity:low+random()*(high-low),
          filter:level<2?'none':'blur('+size*.038+'px)',
          background:level<3?'radial-gradient(circle,#e2faff 0%,currentColor 17%,transparent 71%)':
            'radial-gradient(circle,currentColor 0%,transparent 70%)'
        });
        group.append(dot);
      }
      layer.append(group);
    });
  });
  scheduleLights();
}
function updateLights() {
  frame = 0;
  for (const layer of layers) {
    const box = layer.getBoundingClientRect();
    if (box.bottom < 0 || box.top > innerHeight) continue;
    const distance = innerHeight / 2 - box.top - box.height / 2;
    Array.from(layer.children).forEach((group, level) => {
      const x = mouseX * (level + 1) * 8;
      const y = distance * planes[level][6] + mouseY * (level + 1) * 4;
      group.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
    });
  }
}
function scheduleLights() {
  if (!frame) frame = requestAnimationFrame(updateLights);
}
window.addEventListener('pointermove', event => {
  if (event.pointerType === 'touch') return;
  mouseX = event.clientX / innerWidth - 0.5;
  mouseY = event.clientY / innerHeight - 0.5;
  scheduleLights();
});
window.addEventListener('scroll', scheduleLights, {passive:true});
window.addEventListener('resize', scheduleLights);
desktop.addEventListener('change', drawLights);

drawLights();
