# logan84.com

개인 홈페이지(소개 + 앱 목록)와 앱별 개인정보처리방침·약관을 모아 두는 정적 사이트.
주소: https://logan84.com — **Cloudflare Workers**(Worker 이름 `logan84`)로 호스팅합니다.
도메인·DNS·인증서 모두 Cloudflare이며, `logan84.com`과 `www.logan84.com`은 Worker의 사용자 지정 도메인입니다.
`src/index.js`가 http → https, www → 루트 도메인으로 301 리디렉트하고 나머지는 `public/` 정적 파일로 응답합니다.
링크는 상대 경로로 씁니다.

GitHub Pages(`redheart69.github.io/app-policies/`)에도 같은 내용이 push 때마다 배포되지만 사용자 지정 도메인은 뗐습니다
(GitHub이 logan84.com 인증서를 이틀 넘게 발급하지 못해서 2026-12-02 Workers로 이전).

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
- 실제 사이트: `npm run deploy` (처음 한 번 `npx wrangler login`, devlogan84 Cloudflare 계정). push만으로는 logan84.com이 바뀌지 않습니다.
- 로컬 미리보기: `npm install` 후 `npm run dev` → http://localhost:8787 (`.dev.vars`의 `LOCAL_DEV=1`로 리디렉트 생략)
- `git push`는 GitHub Pages(github.io 사본)만 갱신합니다.
