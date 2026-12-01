# 무등산호랭이 영성쌤 — 2027 신년운세

생년월일로 사주 네 기둥과 2027년 총운을 무료로 보여 주고, 상세풀이는 토스페이먼츠 1,000원 결제 후 열리는 사이트입니다.

## 파일
- `index.html` 메인(사주 입력 → 무료 총운 → 결제)
- `success.html` / `fail.html` 결제 성공·실패
- `terms.html` 이용약관 · `refund.html` 환불정책 · `privacy.html` 개인정보처리방침
- `config.js` 클라이언트 키·사업자 정보 (여기만 고치면 됨)
- `api/confirm.js` 결제 승인 서버 함수 (Vercel)
- `lib/fortune.js` 유료 상세풀이 문장 (서버에서만 내려감)

## 연결 순서
1. GitHub에 이 폴더를 올린다.
2. vercel.com 에 GitHub로 가입 → New Project → 이 저장소 Import → Deploy (무료).
3. 토스페이먼츠 개발자센터에서 결제위젯 테스트 키 확인.
   - 클라이언트 키(test_gck_…) → `config.js`
   - 시크릿 키(test_gsk_…) → Vercel > Settings > Environment Variables 에 `TOSS_SECRET_KEY` 로 저장 후 Redeploy
   - 시크릿 키는 절대 GitHub 코드에 넣지 않기!
4. 테스트 결제가 되는지 확인.
5. 토스페이먼츠 전자결제 신청 시 홈페이지 주소로 Vercel 주소를 적는다.
6. 심사 통과 후 live 키로 바꾸면 실제 결제 시작.
