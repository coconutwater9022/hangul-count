# hangul-count

한글 글자수를 '사이트마다 다른 기준'대로 셉니다. 의존성 없음, 브라우저·Node 공용.

```js
const { count, toNFC, chosung } = require('hangul-count');

count('안녕 하세요\n반가워요');
// { withSpaces: 11, withoutSpaces: 9, words: 3, lines: 2, newlines: 1,
//   bytesLegacy: 20, bytesUtf8: 29, jsLength: 11 }

count('가\n나', { crlf: true }).withSpaces;  // 4 — 줄바꿈을 2글자로 세는 입력창 기준
count('👍🏽').withSpaces;                     // 1 (jsLength는 4)
toNFC('ㅎㅏㄴㄱㅡㄹ처럼 풀어진 맥 파일 이름');  // 완성형으로
chosung('대한민국 만세!');                     // 'ㄷㅎㅁㄱ ㅁㅅ!'
```

- `bytesLegacy`: 한글 2바이트(EUC-KR 방식), `bytesUtf8`: 한글 3바이트
- 보이는 글자 단위 계산은 `Intl.Segmenter`를 쓰고, 없으면 코드 포인트 단위로 셉니다.

MIT License

## 응원하기

도움이 됐다면 [투네이션](https://toon.at/donate/watercoconut)으로 응원해 주세요. 후원은 선택이며 모든 기능은 계속 무료입니다.
