'use strict';

// Explicit project registry, rendered without discovery or a build step.
function renderProjectIndex(projects) {
  const index = document.getElementById('project-index');
  index.replaceChildren(...projects.map((project, position) => {
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = project.href;
    const number = document.createElement('span');
    number.className = 'index-number';
    number.textContent = String(position + 1).padStart(2, '0');
    const thumb = document.createElement('img');
    thumb.className = 'index-thumb';
    thumb.src = project.cover;
    thumb.alt = '';
    thumb.loading = 'lazy';
    const titleGroup = document.createElement('span');
    const title = document.createElement('span');
    title.className = 'index-title';
    title.textContent = project.title;
    const summary = document.createElement('span');
    summary.className = 'index-summary';
    summary.textContent = project.summary;
    titleGroup.append(title, summary);
    const category = document.createElement('span');
    category.className = 'index-category';
    category.textContent = project.category;
    const year = document.createElement('span');
    year.className = 'index-year';
    year.textContent = project.year;
    const arrow = document.createElement('span');
    arrow.className = 'index-arrow';
    arrow.textContent = '↗';
    arrow.setAttribute('aria-hidden', 'true');
    link.append(number, thumb, titleGroup, category, year, arrow);
    item.append(link);
    return item;
  }));
  document.querySelectorAll('[data-project-count]').forEach(count => {
    count.textContent = String(projects.length).padStart(2, '0');
  });
}
renderProjectIndex(window.portfolioProjects ?? []);

// Finite, user-directed screen composition; native buttons keep keyboard support.
const preview = document.getElementById('work-preview');
const previewButtons = [...document.querySelectorAll('[data-preview]')];
const adminViews = window.portfolioProjects?.find(project => project.id === 'sbcx')?.adminViews ?? [];
preview.classList.add('is-entering');
preview.addEventListener('animationend', event => {
  if (event.animationName === 'admin-settle') preview.classList.remove('is-entering');
});
previewButtons.forEach(button => button.addEventListener('click', () => {
  const view = adminViews.find(item => item.id === button.dataset.preview);
  if (!view) return;
  preview.classList.remove('is-entering');
  preview.dataset.view = view.id;
  previewButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  preview.querySelectorAll('[data-admin-screen]').forEach(image => {
    const active = image.dataset.adminScreen === view.id;
    image.classList.toggle('is-active', active);
    image.setAttribute('aria-hidden', String(!active));
  });
  document.getElementById('preview-status').textContent = view.status;
  const detail = document.getElementById('preview-detail');
  detail.href = view.href;
  detail.querySelector('span').textContent = `${view.label} 설명 읽기 ↗`;
}));

// Accessible tabs: one tab stop, automatic activation with arrows/Home/End.
document.querySelectorAll('[role="tablist"]').forEach(tablist => {
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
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

// Approved image gallery; source metadata stays with each image.
window.portfolioProjects?.forEach(project => {
  const mount = [...document.querySelectorAll('[data-project-gallery]')]
    .find(item => item.dataset.projectGallery === project.id);
  if (!mount || !project.gallery?.length) return;
  const gallery = document.createElement('div');
  gallery.className = 'gallery';
  gallery.setAttribute('aria-label', `${project.title} 화면`);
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
  heading.textContent = project.galleryTitle ?? '프로젝트 화면';
  const note = document.createElement('p');
  note.textContent = project.galleryNote ?? '이미지를 누르면 원본이 새 탭에서 열립니다.';
  mount.replaceChildren(heading, note, gallery);
});
