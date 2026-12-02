// logan84.com 진입점: http → https, www → 루트 도메인으로 보낸 뒤 정적 파일(public/)을 응답합니다.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    // wrangler dev는 요청 주소를 logan84.com(http)으로 바꿔 보내므로 로컬에서는 리디렉트 생략 (.dev.vars의 LOCAL_DEV)
    if (env.LOCAL_DEV) return env.ASSETS.fetch(request);
    if (url.protocol === "http:" || url.hostname === "www.logan84.com") {
      url.protocol = "https:";
      if (url.hostname === "www.logan84.com") url.hostname = "logan84.com";
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
