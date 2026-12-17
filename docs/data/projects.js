// Project registry. Add approved exports to gallery; see assets/sbcx/README.md.
// The public case study is the source of truth. Only approved local captures here.
window.portfolioProjects = [{
  id: 'sbcx',
  title: 'SBCX 브랜드 인식 조사 플랫폼',
  period: '2026.11.05 — 2026.12.03',
  year: '2026',
  category: '연구 운영 도구',
  summary: '관리자 도구 · 설문 운영 · 분석 화면',
  href: '#case-study',
  cover: './assets/sbcx/local-admin-overview.png',
  adminViews: [
    { id: 'overview', label: '개요', status: '개요 — 목표와 모집 현황', href: '#admin-monitor', src: './assets/sbcx/local-admin-overview.png' },
    { id: 'questions', label: '문항', status: '문항 — 편집, 미리보기, 게시', href: '#admin-prepare', src: './assets/sbcx/local-admin-questions.png' },
    { id: 'groups', label: '집단 · 자극물', status: '집단 · 자극물 — 조건과 배정 설정', href: '#admin-prepare', src: './assets/sbcx/local-admin-groups.png' }
  ],
  galleryTitle: '한 문항씩 전달되는 화면',
  galleryNote: '본조사 앱을 로컬에서 실행한 화면입니다. 문항은 촬영용 가상 내용이며, 외부 연결과 응답 저장은 껐습니다. 이미지를 누르면 원본이 새 탭에서 열립니다.',
  caseStudy: 'https://github.com/zeonzeon-e/portfolio/blob/main/projects/sbcx/README.md',
  gallery: [
    { src: './assets/sbcx/local-survey-desktop.png', width: 1440, height: 960, alt: 'SBCX 실제 로컬 앱의 PC 미리보기. 가상 문항 하나와 라벨을 붙인 7점 척도가 가로로 표시되어 있다.', caption: '01 — PC, 1440 × 960. 실제 로컬 앱의 미리보기 모드. 가상 문항을 사용했으며 실제 자극물과 응답은 포함하지 않았습니다.' },
    { src: './assets/sbcx/local-survey-mobile.png', width: 390, height: 844, alt: 'SBCX 실제 로컬 앱의 모바일 미리보기. 한 문항과 한 줄 7점 척도, 하단 다음 버튼이 배치되어 있다.', caption: '02 — 모바일, 390 × 844. 같은 UI가 좁은 화면에 놓이는 방식. 실제 로컬 앱 캡처이며 문항은 촬영용 예시입니다.' }
  ] // Add later approved Figma exports here using src, alt, caption, width, height.
}];
