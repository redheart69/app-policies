# logan84.com

개인 홈페이지(소개 + 앱 목록)와 앱별 개인정보처리방침·약관을 모아 두는 정적 사이트.
주소: https://logan84.com (Cloudflare에서 산 도메인 → GitHub Pages, DNS only)
GitHub Pages로 호스팅합니다 (`.github/workflows/pages.yml`, main에 push하면 자동 배포).
Cloudflare Workers용 설정(`wrangler.jsonc`)도 있어 그쪽으로 옮길 수도 있습니다.
링크는 상대 경로로 씁니다 (`redheart69.github.io/app-policies/` 주소로 열어도 깨지지 않도록).

## 구조
```
public/
  index.html               홈 (짧은 소개 + 타일 모션, 한국어·영어 전환)
  apps/index.html          앱 목록
  favicon.svg
  app-ads.txt              AdMob 판매자 인증 (Play 스토어 웹사이트가 logan84.com이라 루트에 있어야 함)
  assets/style.css         공통 스타일 (라이트/다크)
  assets/home.css          홈·앱 목록 스타일 (모션 포함, prefers-reduced-motion 대응)
  assets/lang.js           언어 전환 버튼
  assets/apps/<앱>.png     앱 아이콘 (192px)
  404.html
  <앱>/privacy/index.html  앱별 개인정보처리방침 (영어 + 한국어 한 페이지)
```
주소는 폴더 그대로: `/wanted/privacy/`

## 새 앱 추가
1. `public/wanted/privacy/index.html`을 `public/<새앱>/privacy/index.html`로 복사
2. 앱 이름, 수집 항목 표, 사용하는 서비스, 삭제 방법, 최종 수정일을 앱에 맞게 수정
3. `public/assets/apps/<새앱>.png` 아이콘을 넣고 `public/apps/index.html`의 앱 카드(`.app-card`)를 복사해 한국어·영어 문구 수정
4. 배포 후 Play Console(앱 콘텐츠 → 개인정보처리방침)과 앱 안 링크에 주소 입력

## 정책을 고칠 때
- 맨 위 `Last updated / 최종 수정일` 날짜를 바꾸고, 영어·한국어를 같이 고칩니다.
- 수집 항목이 바뀌면 Play Console 데이터 보안 양식도 같이 맞춥니다.

## 배포
- GitHub Pages: `git push` 하면 Actions가 `public/`을 배포합니다.
- 로컬 미리보기: `npm install` 후 `npm run dev` → http://localhost:8787
- (선택) Cloudflare Workers: `npx wrangler login` 후 `npm run deploy`
