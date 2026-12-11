/*
 * 아이패드 단가표 — 가격 고치는 법은 js/shop.js 맨 위 설명 참고.
 * ⚠ 초안: 모델 목록만 있고 가격은 아직 없습니다 (전부 "가격 문의"로 표시).
 *   아이패드는 액정을 "유리(터치)"와 "LCD(화면)"로 나눠 받는 곳이 많아 수리 종류를 셋으로 둡니다.
 */
window.REPAIR_DEVICES.push({
  id: "ipad",
  label: "아이패드",
  searchHint: "예: 프로 11, 에어, 미니",

  // 견적 아래 안내 — 아이패드는 부품 주문 후 수리 (매장 블로그 기준)
  notes: {
    "*": "아이패드는 부품을 주문한 뒤 수리해요. 기종을 알려주시면 부품 도착 일정과 금액을 함께 안내해 드려요.",
  },

  repairs: [
    { id: "glass", label: "유리·터치", desc: "유리 깨짐 · 터치 불량" },
    { id: "lcd", label: "화면(LCD)", desc: "화면 줄 · 멍 · 안 나옴" },
    { id: "battery", label: "배터리", desc: "빨리 닳음 · 부풂 · 충전 불량" },
  ],

  grades: [
    { id: "genuine", label: "정품", sub: "정품 부품", badge: "추천" },
    { id: "compat", label: "호환성", sub: "내구성은 약하나 저렴" },
  ],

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
