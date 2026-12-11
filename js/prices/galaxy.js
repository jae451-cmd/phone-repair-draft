/*
 * 갤럭시 단가표 — 가격 고치는 법은 js/shop.js 맨 위 설명 참고.
 * ⚠ 초안: 모델 목록만 있고 가격은 아직 없습니다 (전부 "문의"로 표시).
 *   가격을 받으면 모델에 p: { lcd: 350000, lcdCompat: 200000, battery: 50000 } 처럼 채우세요.
 */
window.REPAIR_DEVICES.push({
  id: "galaxy",
  label: "갤럭시",
  searchHint: "예: S24 울트라, 폴드6",

  // 수리 항목 (탭 구성은 js/boards.js)
  items: {
    lcd:       { label: "정품 액정", short: "정품액정", sub: "삼성 정품 액정", tag: "lcd", badge: "추천" },
    lcdCompat: { label: "호환성 액정", short: "호환액정", sub: "내구성은 약하나 저렴", tag: "lcd" },
    battery:   { label: "배터리", short: "배터리", sub: "빨리 닳음 · 부풂 · 꺼짐", tag: "battery" },
    backglass: { label: "후면 유리", short: "후면유리", sub: "뒷면 유리 깨짐", tag: "part" },
  },

  series: [
    { id: "s", label: "S 시리즈" },
    { id: "z", label: "Z 폴드·플립" },
    { id: "note", label: "노트" },
    { id: "a", label: "A·퀀텀" },
  ],

  models: [
    { id: "galaxy-s26-ultra", name: "갤럭시 S26 울트라", series: "s", img: "galaxy-s-ultra" },
    { id: "galaxy-s26-plus", name: "갤럭시 S26+", series: "s", img: "galaxy-s" },
    { id: "galaxy-s26", name: "갤럭시 S26", series: "s", img: "galaxy-s" },
    { id: "galaxy-s25-ultra", name: "갤럭시 S25 울트라", series: "s", img: "galaxy-s-ultra" },
    { id: "galaxy-s25-edge", name: "갤럭시 S25 엣지", series: "s", img: "galaxy-s" },
    { id: "galaxy-s25-plus", name: "갤럭시 S25+", series: "s", img: "galaxy-s" },
    { id: "galaxy-s25", name: "갤럭시 S25", series: "s", img: "galaxy-s" },
    { id: "galaxy-s24-ultra", name: "갤럭시 S24 울트라", series: "s", img: "galaxy-s-ultra" },
    { id: "galaxy-s24-plus", name: "갤럭시 S24+", series: "s", img: "galaxy-s" },
    { id: "galaxy-s24", name: "갤럭시 S24", series: "s", img: "galaxy-s" },
    { id: "galaxy-s23-ultra", name: "갤럭시 S23 울트라", series: "s", img: "galaxy-s-ultra" },
    { id: "galaxy-s23-plus", name: "갤럭시 S23+", series: "s", img: "galaxy-s" },
    { id: "galaxy-s23", name: "갤럭시 S23", series: "s", img: "galaxy-s" },
    { id: "galaxy-s22-ultra", name: "갤럭시 S22 울트라", series: "s", img: "galaxy-s-ultra" },
    { id: "galaxy-s22", name: "갤럭시 S22", series: "s", img: "galaxy-s" },
    { id: "galaxy-s21", name: "갤럭시 S21 시리즈", series: "s", img: "galaxy-s" },

    { id: "galaxy-z-fold7", name: "갤럭시 Z 폴드7", series: "z", img: "galaxy-fold" },
    { id: "galaxy-z-flip7", name: "갤럭시 Z 플립7", series: "z", img: "galaxy-flip" },
    { id: "galaxy-z-fold6", name: "갤럭시 Z 폴드6", series: "z", img: "galaxy-fold" },
    { id: "galaxy-z-flip6", name: "갤럭시 Z 플립6", series: "z", img: "galaxy-flip" },
    { id: "galaxy-z-fold5", name: "갤럭시 Z 폴드5", series: "z", img: "galaxy-fold" },
    { id: "galaxy-z-flip5", name: "갤럭시 Z 플립5", series: "z", img: "galaxy-flip" },
    { id: "galaxy-z-fold4", name: "갤럭시 Z 폴드4", series: "z", img: "galaxy-fold" },
    { id: "galaxy-z-flip4", name: "갤럭시 Z 플립4", series: "z", img: "galaxy-flip" },

    { id: "galaxy-note20-ultra", name: "갤럭시 노트20 울트라", series: "note", img: "galaxy-note" },
    { id: "galaxy-note20", name: "갤럭시 노트20", series: "note", img: "galaxy-note" },
    { id: "galaxy-note10", name: "갤럭시 노트10 시리즈", series: "note", img: "galaxy-note" },

    { id: "galaxy-a-series", name: "갤럭시 A 시리즈", series: "a", img: "galaxy-a" },
    { id: "galaxy-quantum", name: "갤럭시 퀀텀 시리즈", series: "a", img: "galaxy-a" },
  ],
});
