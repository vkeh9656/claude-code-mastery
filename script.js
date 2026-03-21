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
 */
const toggleMenu = () => {
  mobileMenu.classList.toggle('hidden');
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
 * 페이지 로드 시 초기화
 */
document.addEventListener('DOMContentLoaded', () => {
  // 모바일 메뉴 토글 이벤트
  if (menuToggle) {
    menuToggle.addEventListener('click', toggleMenu);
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
});

/**
 * 스크롤 이벤트 리스너
 * 활성 네비게이션 링크 업데이트
 */
window.addEventListener('scroll', () => {
  updateActiveNavLink();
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
