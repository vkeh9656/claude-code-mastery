/**
 * 웹 이력서 인터랙션 로직
 * 부드러운 스크롤, 모바일 메뉴, 활성 네비게이션 관리
 */

// DOM 요소 캐싱
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const navLinks = document.querySelectorAll('a[href^="#"]');

/**
 * 모바일 메뉴 토글 함수
 * 모바일 화면에서 메뉴 열기/닫기 처리
 * ARIA: aria-expanded 상태 동기화
 */
const toggleMenu = () => {
  mobileMenu.classList.toggle('hidden');
  // 접근성: aria-expanded 상태 동기화
  const isExpanded = !mobileMenu.classList.contains('hidden');
  menuToggle.setAttribute('aria-expanded', isExpanded.toString());
};

/**
 * 섹션으로 부드럽게 스크롤하는 함수
 * @param {string} sectionId - 스크롤 대상 섹션의 ID
 */
const scrollToSection = (sectionId) => {
  const section = document.querySelector(sectionId);
  if (section) {
    section.scrollIntoView({ behavior: 'smooth' });
    // 모바일 메뉴가 열려있으면 닫기
    mobileMenu.classList.add('hidden');
  }
};

/**
 * 헤더 스크롤 시 그림자 강조 함수
 * 스크롤 50px 이상 시 헤더에 shadow-lg 적용
 */
const updateHeaderOnScroll = () => {
  const header = document.querySelector('nav');
  if (window.scrollY > 50) {
    header.classList.add('shadow-lg');
  } else {
    header.classList.remove('shadow-lg');
  }
};

/**
 * 맨 위로 버튼 표시/숨김 함수
 * 스크롤 300px 이상 시 버튼 표시
 */
const updateBackToTopButton = () => {
  const backToTopBtn = document.getElementById('backToTop');
  if (window.scrollY > 300) {
    backToTopBtn.classList.remove('hidden');
    backToTopBtn.classList.add('flex');
  } else {
    backToTopBtn.classList.add('hidden');
    backToTopBtn.classList.remove('flex');
  }
};

/**
 * 페이지 맨 위로 부드럽게 스크롤
 */
const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

/**
 * 활성 네비게이션 링크 업데이트 함수
 * 현재 보이는 섹션에 따라 네비게이션 항목 활성화
 */
const updateActiveNavLink = () => {
  const scrollPosition = window.scrollY + 100; // 네비게이션 높이 고려

  navLinks.forEach((link) => {
    link.classList.remove('active');
    const targetId = link.getAttribute('href');

    if (targetId && targetId !== '#') {
      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        const sectionTop = targetSection.offsetTop;
        const sectionBottom = sectionTop + targetSection.offsetHeight;

        // 현재 스크롤 위치가 섹션 범위 내에 있으면 활성화
        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
          link.classList.add('active');
        }
      }
    }
  });
};

/**
 * 타이핑 애니메이션 초기화 함수
 * 프로필 섹션의 직함 텍스트를 순차적으로 타이핑하는 효과
 */
const initTypingAnimation = () => {
  const typingTarget = document.getElementById('typing-text');
  if (!typingTarget) return;

  // 순환할 직함 목록
  const roles = [
    '풀스택 웹 개발자',
    'React 전문 개발자',
    'Node.js 백엔드 개발자',
    'UI/UX 구현 전문가'
  ];

  let roleIndex = 0;      // 현재 직함 인덱스
  let charIndex = 0;      // 현재 문자 위치
  let isDeleting = false; // 삭제 중 여부

  const typeLoop = () => {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      // 삭제: 한 글자씩 제거
      typingTarget.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
    } else {
      // 타이핑: 한 글자씩 추가
      typingTarget.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
    }

    // 타이핑 완료 시 잠시 대기 후 삭제 시작
    if (!isDeleting && charIndex === currentRole.length) {
      setTimeout(() => { isDeleting = true; }, 1800);
    }

    // 삭제 완료 시 다음 직함으로 전환
    if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }

    // 타이핑 속도: 삭제 시 더 빠르게
    const speed = isDeleting ? 60 : 100;
    setTimeout(typeLoop, speed);
  };

  // 커서 깜빡임을 위한 CSS 클래스 추가
  typingTarget.classList.add('typing-cursor');
  typeLoop();
};

/**
 * 페이지 로드 시 초기화
 */
document.addEventListener('DOMContentLoaded', () => {
  // 모바일 메뉴 토글 이벤트
  if (menuToggle) {
    menuToggle.addEventListener('click', toggleMenu);
  }

  // 맨 위로 버튼 클릭 이벤트
  const backToTopBtn = document.getElementById('backToTop');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', scrollToTop);
  }

  // 네비게이션 링크 클릭 이벤트
  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId && targetId !== '#') {
        e.preventDefault();
        scrollToSection(targetId);
      }
    });
  });

  // 초기 활성 링크 설정
  updateActiveNavLink();
  updateBackToTopButton();

  // 타이핑 애니메이션 시작
  initTypingAnimation();
});

/**
 * 스크롤 이벤트 리스너
 * 활성 네비게이션 링크 업데이트, 헤더 그림자 변화, 맨 위로 버튼 제어
 */
window.addEventListener('scroll', () => {
  updateActiveNavLink();
  updateHeaderOnScroll();
  updateBackToTopButton();
});

/**
 * 윈도우 리사이즈 이벤트
 * 반응형 디자인 변화 감지
 */
window.addEventListener('resize', () => {
  // 데스크톱으로 변경되면 모바일 메뉴 닫기
  if (window.innerWidth >= 768) {
    mobileMenu.classList.add('hidden');
  }
});
