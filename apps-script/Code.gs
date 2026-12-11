/**
 * 퀴즈몽 — Google Apps Script 웹 앱
 * 같은 프로젝트에 'index' 라는 HTML 파일(gemini/퀴즈몽.html 내용)이 있어야 해요.
 */
function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('퀴즈몽')
    // Apps Script는 HTML 안의 viewport 태그를 무시해서, 휴대폰 화면에 맞추려면 여기서 넣어 줘야 해요.
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, viewport-fit=cover');
}
