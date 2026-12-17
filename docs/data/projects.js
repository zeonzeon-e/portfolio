// Project registry. Add approved exports to gallery; see assets/sbcx/README.md.
// The public case study is the source of truth; preview imagery is reconstructed.
window.portfolioProjects = [{
  id: 'sbcx',
  title: 'SBCX 브랜드 인식 조사 플랫폼',
  period: '2026.11.05 — 2026.12.03',
  caseStudy: 'https://github.com/zeonzeon-e/portfolio/blob/main/projects/sbcx/README.md',
  gallery: [
    { src: './assets/sbcx/local-survey-desktop.png', width: 1440, height: 960, alt: 'SBCX 실제 로컬 앱의 PC 미리보기. 가상 문항 하나와 라벨을 붙인 7점 척도가 가로로 표시되어 있다.', caption: 'PC · 실제 로컬 앱 캡처 / 가상 문항. 본조사 UI의 미리보기 모드에서 촬영했으며 실제 조사 문항·자극물·응답은 사용하지 않았습니다.' },
    { src: './assets/sbcx/local-survey-mobile.png', width: 390, height: 844, alt: 'SBCX 실제 로컬 앱의 모바일 미리보기. 한 문항과 한 줄 7점 척도, 하단 다음 버튼이 배치되어 있다.', caption: '모바일 · 실제 로컬 앱 캡처 / 가상 문항. 별도 로컬 실행본에서 촬영했습니다. 위 프로젝트 커버의 재구성 화면 및 아래 체험용 데모와 구분됩니다.' }
  ] // Add later approved Figma exports here using src, alt, caption, width, height.
}];
