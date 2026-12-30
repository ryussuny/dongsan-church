/* ===========================================================
   말씀 나눔 — 저장소 주소

   여기에 구글 앱스 스크립트 웹앱 주소를 붙여 넣으면,
   나눔 글이 모두에게 함께 보이기 시작한다.
   비워 두면 지금처럼 각자 기기에만 저장된다(홈페이지는 그대로 잘 돌아간다).

   주소 받는 법은 저장소의 말씀나눔-설치.md 를 보세요.
   붙여 넣을 주소는 https://script.google.com/macros/s/……/exec 모양이다.
   =========================================================== */
var WORD_API = 'https://script.google.com/macros/s/AKfycbwQutl5NeKIGb7H4KHK8yqNTvF1ih8AEYA5-ny6Qo4tNOGKw4sEIDRdmi4qy45pcA1t/exec';

/* 소리로 읽어 주기 단추 — false 면 감춘다. 다시 쓰려면 true 한 곳만 바꾼다.
   화면에서 data-read 표시가 붙은 것이 모두 감춰진다. 코드와 소리 파일은 그대로 있다.
   (어린이 이야기 연극 「🎭 이야기 들려주기」는 우리가 쓴 이야기라서 여기에 들지 않는다.) */
var READ_ALOUD = false;
if(!READ_ALOUD&&typeof document!=='undefined')document.head.insertAdjacentHTML('beforeend','<style>[data-read]{display:none!important}</style>');
