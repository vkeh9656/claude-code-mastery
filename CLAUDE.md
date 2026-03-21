# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

---

## 프로젝트 개요

웹 기반의 현대적인 개발자 이력서 프로젝트입니다. HTML, CSS, JavaScript, TailwindCSS를 활용하여 반응형 웹 이력서를 개발합니다.

**주요 목표**
- 깔끔하고 전문적인 웹 이력서 생성
- 모바일 반응형 디자인 구현
- 부드러운 사용자 경험 제공

---

## 언어 및 커뮤니케이션 규칙

### 기본 설정
- **기본 응답 언어**: 한국어
- **코드 주석**: 한국어로 작성
- **커밋 메시지**: 한국어로 작성 (예: "feat: 프로필 섹션 추가", "fix: 모바일 반응형 버그 수정")
- **문서화**: 한국어로 작성
- **변수명/함수명**: 영어 사용 (코드 표준 준수)

### 예시
```javascript
// 올바른 예시
const scrollToSection = (sectionId) => {
  // 부드러운 스크롤 이동
  const element = document.getElementById(sectionId);
  element?.scrollIntoView({ behavior: 'smooth' });
};

// 잘못된 예시 (한글 변수명 사용 금지)
const 섹션으로이동 = (섹션아이디) => { ... };
```

---

## 프로젝트 구조

```
claude-code-mastery/
├── index.html           # 메인 이력서 페이지
├── script.js            # JavaScript 인터랙션 로직
├── styles.css           # 커스텀 스타일 (필요시)
├── tailwind.config.js   # TailwindCSS 설정 파일
├── package.json         # 프로젝트 의존성
├── assets/              # 이미지, 아이콘 등 리소스
├── ROADMAP.md          # 프로젝트 개발 로드맵
└── CLAUDE.md           # Claude Code 가이드 문서
```

---

## 기술 스택

- **HTML5**: 의미론적 마크업 구조
- **CSS3 + TailwindCSS**: 반응형 스타일링
- **JavaScript**: DOM 조작 및 인터랙션
- **TailwindCSS**: 유틸리티 기반 CSS 프레임워크

### 설치 및 실행

```bash
# 의존성 설치
npm install

# TailwindCSS 개발 서버 실행
npm run dev

# TailwindCSS 빌드 (프로덕션)
npm run build

# 로컬 서버 실행 (Live Server 추천)
# VS Code 확장: "Live Server" 설치 후 우클릭 → Open with Live Server
```

---

## 개발 가이드라인

### HTML 구조
- 의미론적 HTML5 태그 사용 (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`)
- 각 섹션은 `id` 속성으로 고유하게 식별
- 접근성을 위해 적절한 ARIA 레이블 추가

### CSS/TailwindCSS 사용법
- TailwindCSS 유틸리티 클래스 우선 사용
- 커스텀 스타일은 `styles.css`에 작성
- 반응형 디자인: `sm:`, `md:`, `lg:` 접두사 활용
- 색상 정의는 `tailwind.config.js`에서 중앙화

### JavaScript
- Vanilla JavaScript 사용 (프레임워크 X)
- DOM 조작은 `querySelector`, `getElementById` 등 활용
- 이벤트 리스너는 페이지 로드 후 초기화
- 함수는 재사용 가능하고 명확한 네이밍 사용

---

## 주요 기능 구현

### 1. 부드러운 스크롤 네비게이션
- 클릭 시 해당 섹션으로 부드럽게 이동
- 구현 위치: `script.js`의 `scrollToSection()` 함수

### 2. 모바일 메뉴 토글
- 모바일 화면에서 메뉴 열기/닫기 기능
- 구현 위치: `script.js`의 `toggleMenu()` 함수

### 3. 활성 네비게이션 표시
- 현재 섹션에 따라 네비게이션 항목 활성화
- 스크롤 이벤트 리스너로 구현

### 4. 반응형 디자인
- Mobile: 375px~
- Tablet: 768px~
- Desktop: 1024px~
- TailwindCSS breakpoint 활용

---

## 커밋 메시지 컨벤션

```
feat: 새로운 기능 추가 (예: "feat: 프로필 섹션 추가")
fix: 버그 수정 (예: "fix: 모바일 네비게이션 토글 버그")
style: 스타일 변경 (예: "style: 헤더 색상 조정")
refactor: 코드 리팩토링 (예: "refactor: 스크롤 함수 최적화")
docs: 문서 수정 (예: "docs: README 업데이트")
test: 테스트 추가/수정 (예: "test: 네비게이션 테스트 추가")
```

---

## 성능 및 최적화 팁

- 이미지는 `assets/` 폴더에 저장하고 압축 필수
- CSS/JS는 최소화하여 배포
- 불필요한 DOM 쿼리 반복 피하기
- 이벤트 리스너는 효율적으로 구성
- 페이지 로드 시간 모니터링

---

## 배포 준비

### 배포 전 체크리스트
- [ ] 모든 링크 정상 작동 확인
- [ ] 반응형 디자인 테스트 (모바일, 태블릿, 데스크톱)
- [ ] 브라우저 호환성 확인 (Chrome, Firefox, Safari, Edge)
- [ ] 성능 최적화 완료
- [ ] SEO 메타 태그 설정
- [ ] 콘솔 오류 없음 확인

### 배포 옵션
- **GitHub Pages**: GitHub 저장소 → Settings → Pages
- **Vercel**: vercel.com에서 저장소 연결
- **Netlify**: netlify.com에서 저장소 연결

---

## 도움말 및 리소스

- [TailwindCSS 공식 문서](https://tailwindcss.com/docs)
- [MDN Web Docs](https://developer.mozilla.org/)
- [ROADMAP.md](./ROADMAP.md): 개발 로드맵 및 진행상황 추적

---

## 추가 노트

- 현재 프로젝트는 초기 단계입니다. ROADMAP.md를 참고하여 단계적으로 진행하세요.
- 각 기능 추가 후에는 테스트를 통해 다른 부분에 영향이 없는지 확인하세요.
- 질문이나 개선 사항이 있으면 코드에 주석으로 남겨주세요.
