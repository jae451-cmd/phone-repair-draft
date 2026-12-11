/*
 * 갤럭시 단가표 — 가격 고치는 법은 js/shop.js 맨 위 설명 참고.
 * ⚠ 초안: 모델 목록만 있고 가격은 아직 없습니다 (전부 "가격 문의"로 표시).
 *   가격을 받으면 예) lcd: { genuine: 350000, refurb: 220000 } 처럼 채우세요.
 */
window.REPAIR_DEVICES.push({
  id: "galaxy",
  label: "갤럭시",
  searchHint: "예: S24 울트라, 폴드6",

  // 견적 아래 안내 (수리 종류별, "*"는 전체) — 매장 블로그 공지 기준
  notes: {
    lcd: "유리만 깨지고 화면은 멀쩡하다면 액정 통째 교체 대신 유리 복원으로 60~80% 저렴하게 고칠 수 있어요 (매장 안내 기준). 가능한지 전화·문자로 먼저 물어봐 주세요.",
  },

  repairs: [
    { id: "lcd", label: "액정", desc: "깨짐 · 터치 불량 · 화면 줄 · 번인" },
    { id: "battery", label: "배터리", desc: "빨리 닳음 · 부풂 · 꺼짐" },
  ],

  grades: [
    { id: "genuine", label: "정품", sub: "삼성 정품 액정", badge: "추천" },
    { id: "refurb", label: "재생", sub: "정품 재생 액정" },
    { id: "compat", label: "호환성", sub: "내구성은 약하나 저렴" },
  ],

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
