'use strict';

// Accessible tabs: one tab stop, automatic activation with arrows/Home/End.
const tabs = [...document.querySelectorAll('[role="tab"]')];
function activateTab(tab) {
  tabs.forEach(item => {
    const active = item === tab;
    item.setAttribute('aria-selected', String(active));
    item.tabIndex = active ? 0 : -1;
    document.getElementById(item.getAttribute('aria-controls')).hidden = !active;
  });
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => activateTab(tab));
  tab.addEventListener('keydown', event => {
    let target;
    if (event.key === 'ArrowRight') target = (index + 1) % tabs.length;
    if (event.key === 'ArrowLeft') target = (index - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') target = 0;
    if (event.key === 'End') target = tabs.length - 1;
    if (target !== undefined) {
      event.preventDefault();
      activateTab(tabs[target]);
      tabs[target].focus();
    }
  });
});

// Fictional questionnaire. No analytics, storage, fetch, or submission endpoint.
const questions = [
  { title: '새로운 서비스를 볼 때, 가장 먼저 살펴보는 것은?', choices: ['무엇을 할 수 있는지', '어떻게 사용하는지', '화면이 어떻게 보이는지'] },
  { title: '안내 화면에서 가장 편안한 방식은?', choices: ['한 번에 하나씩 차근차근', '전체 내용을 한눈에', '필요한 내용만 직접 찾아보기'] },
  { title: '선택을 마친 뒤 어떤 안내가 있으면 좋을까요?', choices: ['선택한 내용 다시 확인하기', '다음에 할 일 알려 주기', '완료되었다는 짧은 메시지'] }
];
const answers = Array(questions.length).fill(null);
let current = 0;
let complete = false;
const byId = id => document.getElementById(id);
const next = byId('next');
const previous = byId('previous');
const choices = byId('choices');

function renderSurvey(moveFocus = false) {
  byId('question-area').hidden = complete;
  byId('survey-complete').hidden = !complete;
  const count = complete ? questions.length : answers.filter(value => value !== null).length;
  byId('survey-progress').value = count;
  byId('step-label').textContent = complete ? '체험 완료' : `문항 ${current + 1} / ${questions.length}`;
  byId('progress-label').textContent = `${Math.round(count / questions.length * 100)}% 완료`;
  if (complete) {
    byId('answer-summary').replaceChildren(...questions.map((question, index) => {
      const item = document.createElement('li');
      item.textContent = question.choices[answers[index]];
      return item;
    }));
    byId('survey-status').textContent = '3개 문항의 체험을 완료했습니다. 응답은 전송되지 않았습니다.';
    if (moveFocus) document.querySelector('#survey-complete h3').focus({preventScroll: true});
    return;
  }
  const question = questions[current];
  byId('question-number').textContent = `QUESTION ${String(current + 1).padStart(2, '0')}`;
  byId('question-title').textContent = question.title;
  choices.querySelector('legend').textContent = question.title;
  choices.querySelectorAll('label').forEach(label => label.remove());
  question.choices.forEach((text, index) => {
    const label = document.createElement('label');
    label.className = 'choice';
    const input = document.createElement('input');
    input.type = 'radio';
    input.name = `question-${current}`;
    input.value = index;
    input.checked = answers[current] === index;
    input.addEventListener('change', () => {
      answers[current] = index;
      next.disabled = false;
      const answered = answers.filter(value => value !== null).length;
      byId('survey-progress').value = answered;
      byId('progress-label').textContent = `${Math.round(answered / questions.length * 100)}% 완료`;
      byId('survey-status').textContent = `${text} 선택. 다음 버튼으로 진행할 수 있습니다.`;
    });
    const content = document.createElement('span');
    content.textContent = text;
    label.append(input, content);
    choices.append(label);
  });
  next.disabled = answers[current] === null;
  next.textContent = current === questions.length - 1 ? '체험 마치기 →' : '다음 문항 →';
  previous.disabled = current === 0;
  byId('survey-status').textContent = `${current + 1}번째 문항. ${question.title}`;
  if (moveFocus) byId('question-title').focus({preventScroll: true});
}
next.addEventListener('click', () => {
  if (answers[current] === null) return;
  if (current < questions.length - 1) current += 1;
  else complete = true;
  renderSurvey(true);
});
previous.addEventListener('click', () => {
  if (current > 0) { current -= 1; renderSurvey(true); }
});
function restart() {
  answers.fill(null);
  current = 0;
  complete = false;
  renderSurvey(true);
  byId('survey-status').textContent = '체험을 처음부터 다시 시작했습니다. 모든 선택을 초기화했습니다.';
}
byId('restart').addEventListener('click', restart);
byId('complete-restart').addEventListener('click', restart);
renderSurvey();

// Approved image gallery extension. Empty until approved captures/exports exist.
const project = window.portfolioProjects?.find(item => item.id === 'sbcx');
if (project?.gallery.length) {
  const gallery = document.createElement('div');
  gallery.className = 'gallery';
  gallery.setAttribute('aria-label', 'SBCX 프로젝트 화면');
  project.gallery.forEach(asset => {
    const figure = document.createElement('figure');
    const image = document.createElement('img');
    image.src = asset.src;
    image.alt = asset.alt;
    image.loading = 'lazy';
    if (asset.width) image.width = asset.width;
    if (asset.height) image.height = asset.height;
    const caption = document.createElement('figcaption');
    caption.textContent = asset.caption;
    const fullImage = document.createElement('a');
    fullImage.href = asset.src;
    fullImage.target = '_blank';
    fullImage.rel = 'noopener';
    fullImage.setAttribute('aria-label', `${asset.alt} 원본 이미지 새 탭에서 보기`);
    fullImage.append(image);
    figure.append(fullImage, caption);
    gallery.append(figure);
  });
  const heading = document.createElement('h3');
  heading.className = 'gallery-heading';
  heading.textContent = '실제 화면, 로컬에서 살펴보기';
  const note = document.createElement('p');
  note.textContent = 'SBCX 본조사 앱을 별도로 실행해 촬영했습니다. 화면 구조는 실제 UI이며, 내용은 공개 촬영용 샘플입니다. 외부 서비스 연결과 응답 저장 기능은 비활성화했습니다. 이미지를 누르면 원본을 새 탭에서 볼 수 있습니다.';
  document.querySelector('.project-facts').after(heading, note, gallery);
}
