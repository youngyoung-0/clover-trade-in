/**
 * Clover Trade — 프리미엄 원페이지 소개 사이트 인터랙션 (BEM 정밀 리팩토링)
 * 순수 JavaScript (프레임워크 없음)
 *
 * 주요 기능:
 *  1. 스크롤 기반 등장 애니메이션 (IntersectionObserver)
 *  2. 부드러운 앵커 스크롤
 *  3. 네비게이션 바 스크롤 배경 전환 (.scrolled 클래스)
 *  4. 모바일 메뉴 토글 (.navbar__toggle & .navbar__links.open)
 *  5. 통계 숫자 카운터 애니메이션
 *  6. 기능 탭 전환 (.features__tab & .features__panel)
 *  7. 리스크 스캐너 시뮬레이션 (.risk-scanner__form & .risk-scanner__result)
 *  8. HS 코드 챗 시뮬레이션 (타자기 효과 & .chat-bubble BEM 구조)
 *  9. prefers-reduced-motion 접근성 지원
 */

document.addEventListener('DOMContentLoaded', () => {
  // ──────────────────────────────────────────────
  // 접근성: 모션 감소 설정 확인
  // 사용자가 시스템에서 모션 감소를 설정한 경우
  // 타자기 효과와 카운터 애니메이션을 즉시 표시
  // ──────────────────────────────────────────────
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ──────────────────────────────────────────────
  // 1. 스크롤 기반 등장 애니메이션
  // "animate-on-scroll" 클래스를 가진 요소가
  // 뷰포트에 15% 이상 진입하면 "visible" 클래스 부여
  // ──────────────────────────────────────────────
  const scrollRevealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // 한 번만 애니메이션하므로 관찰 해제
          scrollRevealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll('.animate-on-scroll').forEach((el) => {
    scrollRevealObserver.observe(el);
  });

  // ──────────────────────────────────────────────
  // 2. 부드러운 앵커 스크롤
  // 해시(#) 링크 클릭 시 해당 섹션으로 부드럽게 이동
  // 네비게이션 바 높이(80px)만큼 오프셋 적용
  // ──────────────────────────────────────────────
  const NAVBAR_OFFSET = 80;

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      // '#' 만 있는 링크는 무시
      if (href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();

      const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - NAVBAR_OFFSET;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth',
      });
    });
  });

  // ──────────────────────────────────────────────
  // 3. 네비게이션 바 스크롤 배경 전환
  // 50px 이상 스크롤하면 scrolled 배경 추가 (.scrolled 매핑 완료)
  // ──────────────────────────────────────────────
  const navbar = document.querySelector('.navbar');

  if (navbar) {
    const handleNavbarScroll = () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    };

    // 초기 상태 반영 (새로고침 시 스크롤 위치 유지 대비)
    handleNavbarScroll();
    window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  }

  // ──────────────────────────────────────────────
  // 4. 모바일 메뉴 토글 (BEM 매핑 완벽 적용)
  // .navbar__toggle 클릭 시 .navbar__links 에 .open 부여
  // 메뉴 내 링크 클릭 시 자동으로 메뉴 닫힘
  // ──────────────────────────────────────────────
  const menuToggle = document.querySelector('.navbar__toggle');
  const navbarLinks = document.querySelector('.navbar__links');

  if (menuToggle && navbarLinks) {
    menuToggle.addEventListener('click', () => {
      navbarLinks.classList.toggle('open');
      menuToggle.classList.toggle('open');
    });

    // 네비게이션 링크 클릭 시 모바일 메뉴 닫기
    navbarLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navbarLinks.classList.remove('open');
        menuToggle.classList.remove('open');
      });
    });
  }

  // ──────────────────────────────────────────────
  // 5. 통계 숫자 카운터 애니메이션
  // data-target 값까지 2초에 걸쳐 easeOutQuart로 증가
  // 천 단위 콤마 포맷, data-suffix 지원 (%, + 등)
  // ──────────────────────────────────────────────

  /**
   * easeOutQuart: 빠르게 시작해서 점점 느려지는 이징
   * @param {number} t - 진행률 (0~1)
   * @returns {number} 이징 적용된 값
   */
  function easeOutQuart(t) {
    return 1 - Math.pow(1 - t, 4);
  }

  /**
   * 숫자를 천 단위 콤마 및 소수점 자리 포맷 (toLocaleString 적용)
   * @param {number} num
   * @param {number} decimals
   * @returns {string}
   */
  function formatNumberWithCommas(num, decimals = 0) {
    return num.toLocaleString('ko-KR', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
  }

  /**
   * 카운터 애니메이션 실행 (실수형 소수점 동적 지원)
   * @param {HTMLElement} el - .stat-number 요소
   */
  function animateCounter(el) {
    const targetAttr = el.getAttribute('data-target');
    const target = parseFloat(targetAttr);
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 2000; // 2초

    // 소수점 여부 및 자릿수 자동 감지
    const isDecimal = targetAttr.includes('.');
    const decimals = isDecimal ? (targetAttr.split('.')[1] || '').length : 0;

    // 모션 감소 설정 시 즉시 표시
    if (prefersReducedMotion) {
      el.textContent = formatNumberWithCommas(target, decimals) + suffix;
      return;
    }

    const startTime = performance.now();

    function updateCounter(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutQuart(progress);
      const currentValue = easedProgress * target;

      el.textContent = formatNumberWithCommas(currentValue, decimals) + suffix;

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      }
    }

    requestAnimationFrame(updateCounter);
  }

  // 카운터 요소를 IntersectionObserver로 감시 (한 번만 실행)
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll('.stat-number').forEach((el) => {
    counterObserver.observe(el);
  });

  // ──────────────────────────────────────────────
  // 6. 기능 탭 전환
  // .features__tabs 내 버튼 클릭 시 해당 패널 표시
  // BEM 클래스 (.features__tab & .features__panel) 리팩토링
  // ──────────────────────────────────────────────
  const featureTabButtons = document.querySelectorAll('.features__tab');
  const featurePanels = document.querySelectorAll('.features__panel');

  featureTabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetPanelId = btn.getAttribute('data-tab');
      if (!targetPanelId) return;

      // 모든 탭 버튼에서 active 제거
      featureTabButtons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      // 클릭한 탭에 active 추가
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      // 모든 패널 숨기고 대상 패널만 표시
      featurePanels.forEach((panel) => {
        panel.classList.remove('active');
      });

      const targetPanel = document.getElementById(targetPanelId);
      if (targetPanel) {
        targetPanel.classList.add('active');
      }
    });
  });

  // ──────────────────────────────────────────────
  // 7. 리스크 스캐너 시뮬레이션
  // 제품/국가 조합에 따른 리스크 분석 결과를 시뮬레이션 (BEM 적용 완료)
  // ──────────────────────────────────────────────

  /** 스캔 데이터: 제품-국가 조합별 리스크 정보 */
  const scanData = {
    'battery-us': {
      score: 72,
      level: 'high',
      levelText: '위험',
      risks: [
        { priority: 'critical', text: 'UN38.3 인증서 필수 — 미제출 시 세관 통관 100% 거부' },
        { priority: 'critical', text: '이중용도 품목 규정 검토 — 전략물자 해당 여부 사전 판정 필요' },
        { priority: 'warning', text: '리튬 배터리 함량 표기 의무화 강화' },
      ],
      docs: [
        'UN38.3 시험성적서 및 인증확인서',
        '위험물 안전보건 데이터시트 (MSDS)',
        '수출허가서 (전략물자 사전판정서 포함)',
        '위험물 포장적합성 인증서',
      ],
    },
    'battery-vn': {
      score: 45,
      level: 'medium',
      levelText: '주의',
      risks: [
        { priority: 'warning', text: '베트남 세관 TCVN 강제 기술 규격 적합성 확인 필요' },
        { priority: 'info', text: '한-아세안 FTA 원산지 증명서 활용 시 특혜관세 적용 가능' },
      ],
      docs: ['원산지 증명서 (C/O Form AK)', 'MSDS (물질안전보건자료)', '수입 면허 사본'],
    },
    'jacket-us': {
      score: 28,
      level: 'low',
      levelText: '안전',
      risks: [
        { priority: 'info', text: 'HS 6201.40 품목분류 최적 매칭 — 기본협정 관세율 7.1% 적용' },
        { priority: 'info', text: '미국 연방거래위원회(FTC) 규정에 따른 섬유 성분 표시 라벨 부착 요망' },
      ],
      docs: ['상업송장 (Commercial Invoice)', '포장명세서 (Packing List)', '섬유 혼용률 시험 성적서'],
    },
    'cosmetics-cn': {
      score: 65,
      level: 'medium',
      levelText: '주의',
      risks: [
        { priority: 'critical', text: '중국 NMPA 수입 화장품 정식 등록/비안(备案) 필수 (미등록 통관 절대 불가)' },
        { priority: 'warning', text: '제한 및 금지 성분 원료 목록 최신 개정본 검수 요망' },
        { priority: 'info', text: '화장품 동물실험 대체 검증 데이터 적용 범위 확대 (효능 테스트 규정)' },
      ],
      docs: ['NMPA 수입 비안 등록 증명서', '원료 배합 성분 분석표', '중문 적합 라벨 시안', '제조시설 GMP 인증서'],
    },
  };

  /** 기본 스캔 결과 (매칭되는 조합이 없을 때) */
  const defaultScan = {
    score: 38,
    level: 'low',
    levelText: '양호',
    risks: [
      { priority: 'info', text: '기본 수출입 세관 통관 공통 서류 준비 상태 확인' },
      { priority: 'info', text: '수입국 원산지(Made in Korea) 표시 마킹 규정 확인' },
    ],
    docs: ['상업송장 (Commercial Invoice)', '포장명세서 (Packing List)', '원산지 증명서 (C/O)'],
  };

  /**
   * 우선순위에 해당하는 아이콘 반환
   * @param {'critical' | 'warning' | 'info'} priority
   * @returns {string} 이모지 아이콘
   */
  function getPriorityIcon(priority) {
    switch (priority) {
      case 'critical':
        return '🔴';
      case 'warning':
        return '🟡';
      case 'info':
        return '🟢';
      default:
        return 'ℹ️';
    }
  }

  /**
   * 스캔 결과 HTML 빌드 (BEM 클래스 구조 및 라이트 테마에 맞춤)
   * @param {object} data - 스캔 결과 데이터
   * @returns {string} 결과 HTML 문자열
   */
  function buildScanResultHTML(data) {
    // 리스크 항목 HTML
    const risksHTML = data.risks
      .map(
        (risk) =>
          `<div class="risk-item risk-${risk.priority}" style="display: flex; gap: var(--space-3); padding: var(--space-3); background: rgba(255,255,255,0.7); border-radius: var(--radius-md); margin-bottom: 8px; border-left: 3px solid var(--alert-${risk.priority === 'critical' ? 'red' : risk.priority === 'warning' ? 'amber' : 'green'}-border); font-size: var(--text-sm);">
            <span class="risk-badge" style="font-weight:700;">${getPriorityIcon(risk.priority)}</span>
            <span style="color: var(--text-primary); font-weight: 500; text-align: left;">${risk.text}</span>
          </div>`
      )
      .join('');

    // 서류 체크리스트 HTML
    const docsHTML = data.docs
      .map(
        (doc) => 
          `<label class="doc-item" style="display: flex; align-items: center; gap: var(--space-3); padding: var(--space-2) var(--space-3); background: #FFFFFF; border: 1px solid var(--surface-glass-border); border-radius: var(--radius-md); font-size: var(--text-sm); font-weight: 500; cursor: pointer; text-align: left; transition: border-color 0.2s;">
            <input type="checkbox" style="accent-color: var(--clv-green); width: 15px; height: 15px;"> ${doc}
          </label>`
      )
      .join('');

    return `
      <div class="score-gauge" style="display: flex; align-items: center; justify-content: center; gap: var(--space-8); margin-bottom: var(--space-6);">
        <div class="score-gauge__circle" style="width: 100px; height: 100px; border-radius: 50%; background: conic-gradient(var(--alert-${data.level === 'high' ? 'red' : data.level === 'medium' ? 'amber' : 'green'}-text) 0deg, var(--alert-${data.level === 'high' ? 'red' : data.level === 'medium' ? 'amber' : 'green'}-text) ${data.score * 3.6}deg, #E2E8F0 ${data.score * 3.6}deg); display: flex; align-items: center; justify-content: center; position: relative;">
          <div style="content: ''; position: absolute; width: 78px; height: 78px; border-radius: 50%; background: #FFFFFF;"></div>
          <span class="score-gauge__value" style="position: relative; z-index: 1; font-family: var(--font-heading); font-size: var(--text-2xl); font-weight: 800; color: var(--alert-${data.level === 'high' ? 'red' : data.level === 'medium' ? 'amber' : 'green'}-text);">${data.score}</span>
        </div>
        <div class="score-gauge__details" style="text-align: left;">
          <h4 style="font-size: 16px; font-weight: 700; color: var(--text-primary); margin-bottom: var(--space-1);">리스크 지수: ${data.score}/100</h4>
          <span style="display: inline-block; font-size: var(--text-xs); font-weight: 700; background: var(--alert-${data.level === 'high' ? 'red' : data.level === 'medium' ? 'amber' : 'green'}-bg); color: var(--alert-${data.level === 'high' ? 'red' : data.level === 'medium' ? 'amber' : 'green'}-text); padding: 2px 10px; border-radius: var(--radius-full);">등급: ${data.levelText}</span>
        </div>
      </div>
      <div class="scan-risks" style="margin-bottom: var(--space-6);">
        <h4 style="font-size: 13px; font-weight: 700; color: var(--text-secondary); margin-bottom: var(--space-3); text-align: left; text-transform: uppercase;">⚠️ 핵심 컴플라이언스 위험 항목</h4>
        ${risksHTML}
      </div>
      <div class="scan-docs">
        <h4 style="font-size: 13px; font-weight: 700; color: var(--text-secondary); margin-bottom: var(--space-3); text-align: left; text-transform: uppercase;">📋 필요 세관 서류 체크리스트</h4>
        <div style="display: flex; flex-direction: column; gap: var(--space-2);">${docsHTML}</div>
      </div>
    `;
  }

  const scanBtn = document.getElementById('scan-btn');
  const scannerResult = document.getElementById('scanner-result');

  if (scanBtn && scannerResult) {
    scanBtn.addEventListener('click', () => {
      // 스캔 중 중복 클릭 방지
      if (scanBtn.disabled) return;

      // 폼에서 선택된 값 읽기
      const productSelect = document.querySelector('#scanner-form select[name="product"]');
      const countrySelect = document.querySelector('#scanner-form select[name="import-country"]');

      const product = productSelect ? productSelect.value : '';
      const country = countrySelect ? countrySelect.value : '';

      // 입력값 검증
      if (!product || !country) {
        scannerResult.innerHTML = `
          <div style="color: var(--alert-red-text); font-weight: 600; font-size: var(--text-sm);">
            ⚠️ 품목과 수입국을 선택해 주세요!
          </div>`;
        return;
      }

      // 조합 키 생성
      const key = `${product}-${country}`;
      const data = scanData[key] || defaultScan;

      // 스캔 버튼 비활성화 및 스캔 애니메이션 시작
      scanBtn.disabled = true;
      scannerResult.innerHTML = `
        <div style="text-align: center; color: var(--text-secondary); position: relative; width: 100%;">
          <div class="spinner" style="width: 36px; height: 36px; border: 3px solid rgba(16, 185, 129, 0.1); border-top-color: var(--clv-green-bright); border-radius: 50%; animation: spin 1s linear infinite; margin: 0 auto var(--space-3) auto;"></div>
          <p style="font-size: var(--text-sm); font-weight: 600; animation: pulse 1.5s ease-in-out infinite;">Clover Trade AI가 글로벌 규제 정보 및 세관 관세 DB 스캔 중...</p>
        </div>`;
      
      // 1.5초 후 결과 표시
      setTimeout(() => {
        scannerResult.innerHTML = buildScanResultHTML(data);
        scanBtn.disabled = false;
      }, 1500);
    });
  }

  // ──────────────────────────────────────────────
  // 8. HS 코드 챗 시뮬레이션
  // 프리셋 질문 클릭 → 사용자 메시지 → 타이핑 표시 → AI 응답
  // 타자기 효과로 한 글자씩 출력 (.chat-bubble BEM 매핑 적용)
  // ──────────────────────────────────────────────

  /** 챗 응답 데이터 */
  const chatResponses = {
    jacket: {
      question: '방수 기능이 있는 아웃도어 재킷인데 HS 코드가 뭐예요?',
      answer:
        '검토 결과, 아웃도어 방수 재킷의 가장 합리적인 HS 코드 분류 및 세관 정보입니다.\n\n1순위: HS 6201.40 (신뢰도 87%)\n기능성 방수/방풍 특화 남성용 재킷\n→ 기본 실행 세율: 7.1%\n\n2순위: HS 6201.93 (신뢰도 11%)\n기타 인조섬유 및 합성섬유 외투\n→ 기본 실행 세율: 28.2%\n\n💡 경고: 미국과 베트남 세관의 품목 해석 기준이 다르므로 선적 전 원산지 정보 라벨(FTC 규정) 부착 요건을 엄밀히 재검수해야 통관 거부를 피할 수 있습니다.',
    },
    battery: {
      question: '리튬이온 배터리는 어떤 HS 코드로 분류하나요?',
      answer:
        '리튬이온 배터리(축전지) 품목 분류 가이드입니다.\n\n최적 매칭: HS 8507.60 (신뢰도 92%)\n리튬이온 축전지 및 에너지 저장 셀\n→ 미국 수입 관세율: 3.4%\n→ EU 수입 관세율: 2.7%\n\n🚨 중요 리스크: 리튬이온 배터리는 국제 운송 시 위험물(Hazardous Goods)로 분류되어 UN38.3 시험성적서 및 위험물 검사필증 미지참 시 세관에서 100% 압류됩니다.',
    },
    cosmetics: {
      question: '화장품 중국 수출 시 주요 규제 요건은 어떻게 되나요?',
      answer:
        '중국향 수입 화장품 통관 요건입니다.\n\n필수 의무: 중국 약품감독관리국(NMPA) 공식 수입 등록 및 비안(备案) 완료 확인\n\n⚠️ 성분 규제: NMPA 성분 배합 한도 규정 준수 (사용 금지 성분 1,286종 검수 요망)\n\n💡 2026년 업데이트: 성분 안전성 자료 및 제조시설 GMP 원본 인증 증빙 서류 제출이 완전 필수화되었습니다. 한-아세안/한-중 FTA 원산지 증명 시 기본 특혜 관세 0% 적용을 확인하세요.',
    },
  };

  const chatContainer = document.getElementById('chat-container');
  const presetButtons = document.querySelectorAll('.chat-presets button');

  /**
   * 모든 프리셋 버튼의 활성/비활성 전환
   * @param {boolean} disabled
   */
  function setPresetButtonsDisabled(disabled) {
    presetButtons.forEach((btn) => {
      btn.disabled = disabled;
    });
  }

  /**
   * 채팅 메시지 버블 생성 및 추가
   * @param {string} text - 메시지 내용
   * @param {'user' | 'ai'} role - 발신자
   * @param {HTMLElement} container - 채팅 컨테이너
   * @returns {HTMLElement} 생성된 메시지 요소
   */
  function addChatMessage(text, role, container) {
    const msgEl = document.createElement('div');
    msgEl.classList.add('chat-bubble', `chat-bubble--${role}`);
    msgEl.textContent = text;
    container.appendChild(msgEl);
    // 스크롤을 최하단으로
    container.scrollTop = container.scrollHeight;
    return msgEl;
  }

  /**
   * 타이핑 인디케이터 생성
   * @param {HTMLElement} container
   * @returns {HTMLElement} 타이핑 인디케이터 요소
   */
  function addTypingIndicator(container) {
    const typingEl = document.createElement('div');
    typingEl.classList.add('chat-bubble', 'chat-bubble--ai', 'chat-bubble--typing');
    typingEl.innerHTML = '<span class="dot" style="display:inline-block; width:5px; height:5px; border-radius:50%; background:#94A3B8; animation:bounce 1.3s infinite ease-in-out; margin: 0 1.5px;"></span><span class="dot" style="display:inline-block; width:5px; height:5px; border-radius:50%; background:#94A3B8; animation:bounce 1.3s infinite ease-in-out; animation-delay:0.2s; margin: 0 1.5px;"></span><span class="dot" style="display:inline-block; width:5px; height:5px; border-radius:50%; background:#94A3B8; animation:bounce 1.3s infinite ease-in-out; animation-delay:0.4s; margin: 0 1.5px;"></span>';
    container.appendChild(typingEl);
    container.scrollTop = container.scrollHeight;
    return typingEl;
  }

  /**
   * 타자기 효과로 텍스트 출력
   * 모션 감소 설정 시 즉시 전체 텍스트 표시
   * @param {HTMLElement} element - 대상 요소
   * @param {string} text - 출력할 텍스트
   * @param {number} delay - 글자 간 딜레이 (ms)
   * @returns {Promise<void>}
   */
  function typewriterEffect(element, text, delay = 15) {
    return new Promise((resolve) => {
      if (prefersReducedMotion) {
        element.textContent = text;
        if (element.parentElement) {
          element.parentElement.scrollTop = element.parentElement.scrollHeight;
        }
        resolve();
        return;
      }

      let index = 0;
      element.textContent = '';

      function typeNextChar() {
        if (index < text.length) {
          element.textContent += text.charAt(index);
          index++;
          if (element.parentElement) {
            element.parentElement.scrollTop = element.parentElement.scrollHeight;
          }
          setTimeout(typeNextChar, delay);
        } else {
          resolve();
        }
      }

      typeNextChar();
    });
  }

  /**
   * AI 응답 버블 엘리먼트 생성
   * @param {HTMLElement} container
   * @returns {HTMLElement}
   */
  function createAIResponseElement(container) {
    const msgEl = document.createElement('div');
    msgEl.classList.add('chat-bubble', 'chat-bubble--ai');
    msgEl.style.whiteSpace = 'pre-wrap';
    container.appendChild(msgEl);
    container.scrollTop = container.scrollHeight;
    return msgEl;
  }

  // 프리셋 질문 버튼 이벤트 바인딩
  presetButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!chatContainer) return;

      const responseKey = btn.getAttribute('data-question');
      const responseData = chatResponses[responseKey];
      if (!responseData) return;

      // 1. 모든 프리셋 버튼 비활성화
      setPresetButtonsDisabled(true);

      // 2. 사용자 메시지 추가
      addChatMessage(responseData.question, 'user', chatContainer);

      // 3. 400ms 후 타이핑 인디케이터 표시
      setTimeout(() => {
        const typingIndicator = addTypingIndicator(chatContainer);

        // 4. 1.2초 후 타이핑 인디케이터 제거 → AI 응답 표시
        setTimeout(() => {
          typingIndicator.remove();

          const aiMsgEl = createAIResponseElement(chatContainer);

          // 타자기 효과로 응답 출력
          typewriterEffect(aiMsgEl, responseData.answer, 15).then(() => {
            // 5. 응답 완료 후 프리셋 버튼 재활성화
            setPresetButtonsDisabled(false);
          });
        }, 1200);
      }, 400);
    });
  });

  // ──────────────────────────────────────────────
  // 9. 규제 알림 센터 실시간 국가 필터링 인터랙션 (CEO 피드백 신설)
  // ──────────────────────────────────────────────
  const alertFilterButtons = document.querySelectorAll('.alert-filter-btn');
  const alertCards = document.querySelectorAll('.alert-card');

  if (alertFilterButtons.length > 0 && alertCards.length > 0) {
    alertFilterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const selectedCountry = btn.getAttribute('data-country');
        if (!selectedCountry) return;

        // 1. 모든 알림 필터 버튼에서 active 클래스 제거
        alertFilterButtons.forEach((b) => {
          b.classList.remove('active');
        });
        // 2. 클릭한 필터 버튼에 active 클래스 주입
        btn.classList.add('active');

        // 3. 카드 필터링 처리 (부드러운 페이드인/아웃 전환 지원)
        alertCards.forEach((card) => {
          const cardCountry = card.getAttribute('data-country');
          if (selectedCountry === 'all' || cardCountry === selectedCountry) {
            // 카드를 즉시 표시하고 부드러운 전환 대기
            card.style.display = 'flex';
            card.style.opacity = '0';
            card.style.transform = 'translateY(8px)';
            requestAnimationFrame(() => {
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            });
          } else {
            // 카드 서서히 사라짐 처리 후 안 보이게 숨김
            card.style.opacity = '0';
            card.style.transform = 'translateY(8px)';
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // ──────────────────────────────────────────────
  // 초기화 완료 로그
  // ──────────────────────────────────────────────
  console.log('[Clover Trade] BEM 인터랙션 시스템 및 CEO 피드백 최적화 로드 완료');
});
