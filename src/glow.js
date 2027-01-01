// 어두운 섹션 안에만 구슬을 만듭니다.
const desktop = matchMedia('(min-width: 769px)');
const sections = document.querySelectorAll('#home, #skills, #work, #contact');
const colors = ['#65c9da', '#b38be4', '#8189fb'];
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

// 구슬을 세 겹으로 배치하고 밝기와 크기는 고정합니다.
function drawLights() {
  layers.forEach((layer, sectionIndex) => {
    layer.replaceChildren();
    const count = desktop.matches ? 16 : 7;
    for (let level = 0; level < 3; level++) {
      const group = document.createElement('div');
      group.className = 'orb-plane';
      for (let i = 0; i < count; i++) {
        const dot = document.createElement('i');
        const n = i + level * count + sectionIndex * 53;
        const size = [7, 13, 21][level] + (n * 7 % 6);
        dot.style.width = dot.style.height = size + 'px';
        dot.style.left = (2 + (n * 37.7 + level * 11) % 95) + '%';
        dot.style.top = (3 + (n * 29.3 + n * n * 1.37) % 93) + '%';
        dot.style.color = colors[(i + level) % colors.length];
        dot.style.opacity = [0.25, 0.33, 0.29][level];
        group.append(dot);
      }
      layer.append(group);
    }
  });
  scheduleLights();
}

// 화면에서 본문이 100px 이동할 때 각 층은 92px, 82px, 72px 이동합니다.
function updateLights() {
  frame = 0;
  for (const layer of layers) {
    const box = layer.getBoundingClientRect();
    if (box.bottom < 0 || box.top > innerHeight) continue;
    const distance = innerHeight / 2 - box.top - box.height / 2;
    Array.from(layer.children).forEach((group, level) => {
      const x = mouseX * (level + 1) * 6;
      const y = distance * [0.08, 0.18, 0.28][level] + mouseY * (level + 1) * 4;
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
