/*
 * 아이패드 단가표 — 가격 고치는 법은 js/shop.js 맨 위 설명 참고.
 * ⚠ 초안: 모델 목록만 있고 가격은 아직 없습니다 (전부 "문의"로 표시).
 *   가격을 받으면 모델에 p: { lcd: 300000, battery: 120000 } 처럼 채우세요.
 */
window.REPAIR_DEVICES.push({
  id: "ipad",
  label: "아이패드",
  searchHint: "예: 프로 11, 에어, 미니",

  // 수리 항목 (탭 구성은 js/boards.js)
  items: {
    lcd:       { label: "정품 액정", short: "정품액정", sub: "정품 부품 · 유리·화면 불량", tag: "lcd", badge: "추천" },
    battery:   { label: "배터리", short: "배터리", sub: "빨리 닳음 · 부풂 · 충전 불량", tag: "battery" },
    etc:       { label: "기타 부품", short: "기타부품", sub: "충전 단자 · 버튼 · 카메라 등", tag: "part" },
    mainboard: { label: "메인보드", short: "메인보드", sub: "전원 · 부팅 불량 등 기판 수리", tag: "board", from: true },
  },

  series: [
    { id: "pro", label: "프로" },
    { id: "air", label: "에어" },
    { id: "mini", label: "미니" },
    { id: "base", label: "기본" },
  ],

  models: [
    { id: "ipad-pro-13-m4", name: "아이패드 프로 13 (M4·M5)", series: "pro", img: "ipad-pro" },
    { id: "ipad-pro-11-m4", name: "아이패드 프로 11 (M4·M5)", series: "pro", img: "ipad-pro" },
    { id: "ipad-pro-12-9", name: "아이패드 프로 12.9 (3~6세대)", series: "pro", img: "ipad-pro" },
    { id: "ipad-pro-11", name: "아이패드 프로 11 (1~4세대)", series: "pro", img: "ipad-pro" },

    { id: "ipad-air-13", name: "아이패드 에어 13 (M2·M3)", series: "air", img: "ipad-modern" },
    { id: "ipad-air-11", name: "아이패드 에어 11 (M2·M3)", series: "air", img: "ipad-modern" },
    { id: "ipad-air-5", name: "아이패드 에어 5세대", series: "air", img: "ipad-modern" },
    { id: "ipad-air-4", name: "아이패드 에어 4세대", series: "air", img: "ipad-modern" },
    { id: "ipad-air-3", name: "아이패드 에어 3세대", series: "air", img: "ipad-home" },

    { id: "ipad-mini-7", name: "아이패드 미니 7세대", series: "mini", img: "ipad-mini" },
    { id: "ipad-mini-6", name: "아이패드 미니 6세대", series: "mini", img: "ipad-mini" },
    { id: "ipad-mini-5", name: "아이패드 미니 5세대", series: "mini", img: "ipad-home" },

    { id: "ipad-11", name: "아이패드 11세대 (A16)", series: "base", img: "ipad-modern" },
    { id: "ipad-10", name: "아이패드 10세대", series: "base", img: "ipad-modern" },
    { id: "ipad-9", name: "아이패드 9세대", series: "base", img: "ipad-home" },
    { id: "ipad-8", name: "아이패드 8세대", series: "base", img: "ipad-home" },
    { id: "ipad-7", name: "아이패드 7세대", series: "base", img: "ipad-home" },
  ],
});
