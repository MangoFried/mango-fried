// 기술 버튼과 같은 순서로 작업 내용과 도구를 정리합니다.
const details = [
  ['구동부와 브레이크, 체인, 유압설비의 상태를 점검합니다.', '제조사 정비 매뉴얼 · 설비 도면'],
  ['회로도에서 전원과 접점을 따라 제어 신호의 흐름을 확인합니다.', '전기 도면 · 디지털 멀티미터'],
  ['현장에서 측정한 값과 도면을 비교해 고장 범위를 좁힙니다.', '디지털 멀티미터 · 절연저항계'],
  ['기종별 도면과 매뉴얼을 찾아보고 고장 이력을 정리합니다.', '제조사 기술자료 · VS Code · GitHub'],
  ['래더에서 입출력 신호와 관련 디바이스를 추적합니다.', 'XG5000 · MASTER-K'],
  ['운전 상태와 에러 코드, 구동부의 제어 신호를 확인합니다.', '인버터 매뉴얼 · 디지털 멀티미터']
];
const buttons = document.querySelectorAll('.choices button');
const info = document.querySelector('.info');
buttons.forEach((button, index) => {
  button.addEventListener('click', () => {
    selectSkill(index);
    buttons.forEach(item => item.setAttribute('aria-pressed', item === button));
    info.querySelector('strong').textContent = button.textContent;
    info.querySelector('small').textContent = index < 4 ? '현장 실무' : '실무·학습';
    info.querySelector('small').style.color = index < 4 ? '#21ceef' : '#ffc36b';
    info.querySelector('p').textContent = details[index][0];
    info.querySelector('div').textContent = details[index][1];
  });
});

// 선택한 기술과 같은 위치에 있는 눈금을 강조합니다.
const dial = document.querySelector('.ring');
const arcs = dial.querySelectorAll('.arc');
function selectSkill(index) {
  const selected = buttons[index];
  arcs.forEach((arc, number) => arc.classList.toggle('current', number === index));
  dial.style.setProperty('--tone', index < 4 ? '#22d1f3' : '#ffc36b');
  dial.querySelector(':scope > div > svg').replaceWith(selected.querySelector('svg').cloneNode(true));
  dial.querySelector('b').textContent = selected.textContent;
  dial.querySelector('span').textContent = '0' + (index + 1) + ' / 06';
}
selectSkill(0);
