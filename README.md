# 🍀 Clover Trade (AI 기반 무역 컴플라이언스 인텔리전스 플랫폼)

> **"선적 전에 알아야 할 모든 것"**  
> Clover Trade는 중소 수출기업(SME)과 물류 포워더를 위한 **AI 기반 무역 컴플라이언스 및 통관 리스크 사전 탐지 플랫폼**의 프리미엄 소개 웹사이트입니다.

---

## ✨ 핵심 차별화 기능 (인터랙티브 데모)

본 웹사이트는 단순한 텍스트 소개 페이지를 넘어, 실제 서비스의 핵심 기능 3가지를 웹 브라우저 상에서 즉각 체험해 볼 수 있는 **고화질 인터랙티브 시뮬레이션 대시보드**를 포함하고 있습니다.

1. **🚦 통관 리스크 스캐너 (Risk Scanner)**
   - 수출할 **품목**(리튬 배터리, 아웃도어 의류, 화장품 등)과 **도착국**(미국, 베트남, 중국)을 지정하고 스캔을 누르면, Clover AI가 실시간으로 통관 위험 점수(Risk Score, 100점 만점)와 이에 대응하는 **필수 구비 서류 체크리스트**를 자동으로 생성합니다.
2. **💬 HS 코드 분류 AI 어시스턴트 (HS Code Assistant)**
   - 메신저 대화 형태의 UI를 통해 수출 예정인 품목의 애매한 특징(예: 방수 아웃도어 재킷)을 질문하면, AI가 타이핑 스트리밍 효과와 함께 최적 매칭 **1·2순위 HS 코드**, **국가별 예상 실행 관세율**, 그리고 **오분류 시 발생할 패널티 주의점**을 가이드합니다.
3. **🔔 실시간 규제 변경 알림 센터 (Regulation Alert Feed)**
   - WTO ePing 및 주요 수입국의 갑작스러운 기술 장벽(TBT), 위생 검역(SPS) 기준 개정을 **긴급(Red), 주의(Amber), 참고(Green)**의 3단계로 직관적으로 분류하여 선적 D-Day에 맞춰 D-18, D-45 알림 카드로 제공합니다.

---

## 💎 프리미엄 디자인 시스템 (Light Glassmorphism)

Clover Trade 소개 페이지는 B2B SaaS 솔루션 특유의 신뢰감과 현대적인 세련미를 전달하기 위해 **Premium Light Glassmorphism** 디자인 가이드를 준수합니다.

- **글래스모피즘 레이어**: 배경에 은은하게 투명 처리를 입히고 백그라운드 블러(`backdrop-filter: blur(20px)`) 및 초미세 그림자 기법을 더해 고급스러운 유리 질감의 카드 섹션을 설계했습니다.
- **고해상도 인라인 SVG 아이콘**: 기기별로 깨지고 다르게 보이는 일반 이모지 대신, 벡터 기반의 정밀한 **Feather SVG 아이콘**을 수동 임베딩하여 UI의 일관성과 정밀한 전문성을 확보했습니다.
- **반응형 리퀴드 레이아웃**: Flexbox 및 CSS Grid를 고도화하여 모바일(Mobile), 태블릿(Tablet), 데스크톱(Desktop) 환경 어디서든 레이아웃 꼬임 없이 완벽하게 반응형으로 레이아웃이 흘러갑니다.
- **타이포그래피 및 배색**: 구글 프리미엄 폰트 `Outfit`과 가독성이 검증된 `Pretendard`/`Noto Sans KR`을 매칭하고, 클로버 에메랄드 그린과 사이버 로열 블루의 HSL 배색을 조화롭게 이끌어 냈습니다.

---

## 📂 프로젝트 디렉토리 구조 (Directory Structure)

본 프로젝트는 유지보수성과 확장성을 극대화하기 위해 폴더별로 깔끔하고 정돈된 모듈 구조를 따릅니다.

```
clover-trade-in/
├── .github/
│   └── workflows/
│       └── static.yml         # GitHub Pages 자동 배포 CI/CD 파이프라인
├── assets/
│   └── clover_brand1.png      # 플랫폼 메인 브랜드 로고 이미지
├── css/
│   └── style.css              # 프리미엄 디자인 시스템 CSS 스타일시트 (45KB)
├── js/
│   └── app.js                 # 리스크 스캔 & AI 챗봇 핵심 비즈니스 로직 스크립트
├── index.html                 # 시맨틱 마크업 및 검색엔진(SEO) 최적화 웹 문서
├── storyboard_v2.md           # 기획 스토리보드 및 수치 근거 출처 문서
├── CLAUDE.md                  # GStack AI 개발 프로세스 및 QA 가이드
└── README.md                  # 본 프로젝트 기술 명세서 (현재 파일)
```

---

## 🛠️ 개발 DX & 로컬 실행 방법

로컬 환경에서 웹사이트를 구동하여 인터랙션 효과(타이핑 스트리밍, 카운트업, 게이지 컴파일 등)를 완전하게 보려면 웹 서버를 통해 여는 것을 권장합니다.

### 방법 A: Node.js (npx) 사용 (실시간 코드 변경 반영 - 추천)
```bash
npx -y live-server .
```
* 주소: 자동으로 `http://127.0.0.1:8080` 웹 브라우저 창이 열립니다.

### 방법 B: Python 내장 웹 서버 사용
```bash
python3 -m http.server 8000
```
* 주소: 웹 브라우저 창에 `http://localhost:8000`을 입력하여 접속합니다.

---

## 🚀 GitHub Pages를 통한 초고속 자동 배포

본 저장소는 커밋을 반영해 GitHub에 푸시하는 즉시 별도 배포 툴 없이 **GitHub Pages** 상에 완전 자동 배포 및 동기화됩니다.

1. 본인의 코드를 원격 저장소에 푸시합니다.
   ```bash
   git add .
   git commit -m "feat: Clover Trade 소개 페이지 배포"
   git push origin main
   ```
2. GitHub 저장소의 **Settings** -> **Pages** 탭으로 이동합니다.
3. **Build and deployment** 섹션의 **Source**를 `GitHub Actions`로 설정해 줍니다.
4. 상단 **Actions** 탭에서 배포가 완료된 것을 확인한 뒤 나만의 무료 배포 URL을 즉시 사용할 수 있습니다.

---

## 🛡️ 신뢰도 공공 데이터 출처

- **규제**: WTO ePing SPS/TBT 데이터베이스
- **관세**: 관세청 수출입무역통계 및 ITC Market Access Map
- **리스크**: 외교통상부 국가/지역별 치안 안전 정보 API
- **HS 코드**: 관세평가분류원 품목분류 결정 사례 DB 및 WCO 해설서

---
*Last Updated: 2026년 5월 - Clover Trade-in Dev Team*
