/* 청소년 화면의 영어 본문 설정. 본문은 assets/web/<책>.json 에서 그날 책만 받아 온다.
   World English Bible (퍼블릭 도메인). 본문을 한 글자도 고치지 않는다 — 고치면 이 이름을 쓸 수 없다.
   만든 곳: build_web.py (손으로 고치지 않는다). */
var WORD_YOUTH_EN = {
 "meta": {
  "version": "World English Bible Updated (WEB), American edition",
  "notice": "The World English Bible is in the Public Domain. That means that it is not copyrighted. However, \"World English Bible\" is a Trademark of eBible.org.",
  "source": "https://ebible.org/details.php?id=engwebp",
  "translation": "web",
  "translations": {
   "web": {
    "label": "English (WEB)",
    "path": "assets/web/",
    "enabled": true
   },
   "niv": {
    "label": "English (NIV)",
    "path": "",
    "enabled": false
   }
  }
 },
 "books": {
  "창세기": [
   "gen",
   "Genesis"
  ],
  "출애굽기": [
   "exo",
   "Exodus"
  ],
  "여호수아": [
   "jos",
   "Joshua"
  ],
  "룻기": [
   "rut",
   "Ruth"
  ],
  "사무엘상": [
   "1sa",
   "1 Samuel"
  ],
  "열왕기상": [
   "1ki",
   "1 Kings"
  ],
  "열왕기하": [
   "2ki",
   "2 Kings"
  ],
  "느헤미야": [
   "neh",
   "Nehemiah"
  ],
  "에스더": [
   "est",
   "Esther"
  ],
  "시편": [
   "psa",
   "Psalm"
  ],
  "잠언": [
   "pro",
   "Proverbs"
  ],
  "전도서": [
   "ecc",
   "Ecclesiastes"
  ],
  "이사야": [
   "isa",
   "Isaiah"
  ],
  "예레미야": [
   "jer",
   "Jeremiah"
  ],
  "예레미야애가": [
   "lam",
   "Lamentations"
  ],
  "다니엘": [
   "dan",
   "Daniel"
  ],
  "요나": [
   "jon",
   "Jonah"
  ],
  "미가": [
   "mic",
   "Micah"
  ],
  "마태복음": [
   "mat",
   "Matthew"
  ],
  "마가복음": [
   "mar",
   "Mark"
  ],
  "누가복음": [
   "luk",
   "Luke"
  ],
  "요한복음": [
   "joh",
   "John"
  ],
  "사도행전": [
   "act",
   "Acts"
  ],
  "로마서": [
   "rom",
   "Romans"
  ],
  "고린도전서": [
   "1co",
   "1 Corinthians"
  ],
  "고린도후서": [
   "2co",
   "2 Corinthians"
  ],
  "갈라디아서": [
   "gal",
   "Galatians"
  ],
  "에베소서": [
   "eph",
   "Ephesians"
  ],
  "빌립보서": [
   "phi",
   "Philippians"
  ],
  "데살로니가전서": [
   "1th",
   "1 Thessalonians"
  ],
  "디모데후서": [
   "2ti",
   "2 Timothy"
  ],
  "히브리서": [
   "heb",
   "Hebrews"
  ],
  "베드로전서": [
   "1pe",
   "1 Peter"
  ],
  "요한일서": [
   "1jo",
   "1 John"
  ],
  "요한계시록": [
   "rev",
   "Revelation"
  ]
 }
};
