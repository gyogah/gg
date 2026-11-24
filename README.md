# 보물은행 (Bomul Ginkgo)

100% 국산 충남 공주 프리미엄 깐 햇은행 산지직송 스토어 웹 애플리케이션입니다.

## 주요 기능

- **인터랙티브 히어로 & 은행나무 털기 이벤트**: 5알 이상 수확 시 첫 구매 2,000원 할인 쿠폰 발급
- **브랜드 스토리 & 4단계 안심 위생 공정**: 껍질 완전 탈곡, 무농약 인증서 모달, 공정 안내
- **상품 카탈로그**: 500g / 1kg / 선물세트 / 미식 세트 / B2B 5kg 업소용 벌크 및 아코디언 추가 옵션
- **조리 레시피 & 타이머 / 섭취량 계산기**: 연령·체중 기준 권장 섭취량 계산 및 조리 타이머
- **장바구니 · 주문 결제 · 배송조회 · 마이페이지**: 4단계 멤버십 등급(`은행` · `은은행` · `금은행` · `프리미엄은행`), 100원당 1P 적립, 주문·환불 신청(`localStorage` 기반)

## 기술 스택

- React 19 + TypeScript
- Vite 8 + Tailwind CSS v4
- Lucide React Icons

## 로컬 실행

```bash
npm install
npm run dev
```

## 프로덕션 빌드 & 검증

```bash
npm run lint
npm run build
npm run preview
```

## GitHub Pages 배포 방법

1. GitHub에 새 저장소를 생성한 뒤 프로젝트를 푸시합니다.
   ```bash
   git init
   git add .
   git commit -m "Initial commit: 보물은행 스토어"
   git branch -M main
   git remote add origin https://github.com/<아이디>/<저장소명>.git
   git push -u origin main
   ```
2. GitHub 저장소의 **Settings > Pages**에서 **Source**를 **GitHub Actions**로 선택합니다.
3. `main` 브랜치에 푸시할 때마다 `.github/workflows/deploy.yml` 워크플로가 자동으로 타입 검사(`npm run lint`), 빌드(`npm run build`), GitHub Pages 배포를 수행합니다.
