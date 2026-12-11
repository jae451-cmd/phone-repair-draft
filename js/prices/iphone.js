/*
 * 아이폰 단가표 — 가격 고치는 법은 js/shop.js 맨 위 설명 참고.
 * ⚠ 초안 데이터: 단가표 이미지 값. 실제 단가는 나중에 반영.
 * 배터리: 배터리 교체 포스터 기준 "5만원부터"(지원 기종 전체). 17 Air는 포스터에 없어 문의.
 *   대용량 가격을 받으면 battery: { battStd: 50000, battHigh: 70000 } 처럼 추가.
 * 뒷유리: 매장 블로그 공지 "뒷유리 7만~" 기준 시작가. 후면이 알루미늄인 기종(6~7, SE1)과 17 Pro·Pro Max·Air는 문의.
 * img: assets/phones/<img>.webp 사진 (디자인이 같은 기종끼리 한 장 공유)
 */
window.REPAIR_DEVICES.push({
  id: "iphone",
  label: "아이폰",
  searchHint: "예: 15 프로, 12 mini",

  // 수리 종류
  repairs: [
    { id: "lcd", label: "액정", desc: "깨짐 · 터치 불량 · 화면 줄" },
    { id: "battery", label: "배터리", desc: "빨리 닳음 · 성능 저하 · 꺼짐" },
    { id: "backglass", label: "뒷유리", desc: "뒷면 유리 깨짐 · 금 감" },
  ],

  // 부품 등급 (가격이 들어간 등급만 화면에 나옵니다)
  grades: [
    { id: "genuine", label: "정품", sub: "정품 추출 액정", badge: "추천" },
    { id: "refurbGenuine", label: "정품급 재생", sub: "정품 부품 재생" },
    { id: "refurb", label: "일반 재생", sub: "재생 부품" },
    { id: "fog", label: "FOG 정품", sub: "FOG 정품" },
    { id: "compat", label: "호환성", sub: "내구성은 약하나 저렴" },
    // 배터리 — from: true 이면 "5만원부터"처럼 시작가로 표시
    { id: "battStd", label: "일반 용량", sub: "기종별 금액 상이", from: true },
    { id: "battHigh", label: "대용량", sub: "더 오래 쓰는 대용량", from: true },
    // 뒷유리 — 매장 공지 "뒷유리 7만~" (기종별 금액 상이)
    { id: "backStd", label: "뒷유리 교체", sub: "기종별 금액 상이", from: true },
  ],

  // 시리즈 묶음 (선택 칩)
  series: [
    { id: "17", label: "17" },
    { id: "16", label: "16" },
    { id: "15", label: "15" },
    { id: "14", label: "14" },
    { id: "13", label: "13" },
    { id: "12", label: "12" },
    { id: "11", label: "11" },
    { id: "x", label: "X · XS · XR" },
    { id: "se", label: "SE" },
    { id: "old", label: "8 이하" },
  ],

  // 모델별 가격. lcd = 액정, battery = 배터리
  // 출처 표시: [표] 단가표 이미지, [문자] 실제 문자 견적
  models: [
    { id: "iphone-17-pro-max", name: "아이폰 17 Pro Max", series: "17", img: "iphone-17pro", lcd: { genuine: 590000 }, battery: { battStd: 50000 } }, // [표]
    { id: "iphone-17-pro", name: "아이폰 17 Pro", series: "17", img: "iphone-17pro", lcd: { genuine: 520000 }, battery: { battStd: 50000 } },         // [표]
    { id: "iphone-17-air", name: "아이폰 17 Air", series: "17", img: "iphone-17air", lcd: { genuine: 550000 } },         // [표]
    { id: "iphone-17", name: "아이폰 17", series: "17", img: "iphone-16", battery: { battStd: 50000 }, backglass: { backStd: 70000 } },

    { id: "iphone-16-pro-max", name: "아이폰 16 Pro Max", series: "16", img: "iphone-pro-island", lcd: { genuine: 520000 }, battery: { battStd: 50000 }, backglass: { backStd: 70000 } }, // [표]
    { id: "iphone-16-pro", name: "아이폰 16 Pro", series: "16", img: "iphone-pro-island", lcd: { genuine: 420000 }, battery: { battStd: 50000 }, backglass: { backStd: 70000 } },         // [표]
    { id: "iphone-16-plus", name: "아이폰 16 Plus", series: "16", img: "iphone-16", battery: { battStd: 50000 }, backglass: { backStd: 70000 } },
    { id: "iphone-16", name: "아이폰 16", series: "16", img: "iphone-16", lcd: { genuine: 320000 }, battery: { battStd: 50000 }, backglass: { backStd: 70000 } },                 // [표]
    { id: "iphone-16e", name: "아이폰 16e", series: "16", img: "iphone-16e", battery: { battStd: 50000 }, backglass: { backStd: 70000 } },

    { id: "iphone-15-pro-max", name: "아이폰 15 Pro Max", series: "15", img: "iphone-pro-island", lcd: { genuine: 390000 }, battery: { battStd: 50000 }, backglass: { backStd: 70000 } }, // [표]
    { id: "iphone-15-pro", name: "아이폰 15 Pro", series: "15", img: "iphone-pro-island", battery: { battStd: 50000 }, backglass: { backStd: 70000 } },
    { id: "iphone-15-plus", name: "아이폰 15 Plus", series: "15", img: "iphone-15", lcd: { genuine: 260000 }, battery: { battStd: 50000 }, backglass: { backStd: 70000 } },       // [표] 15+
    { id: "iphone-15", name: "아이폰 15", series: "15", img: "iphone-15", lcd: { genuine: 250000 }, battery: { battStd: 50000 }, backglass: { backStd: 70000 } },                 // [표]

    { id: "iphone-14-pro-max", name: "아이폰 14 Pro Max", series: "14", img: "iphone-pro-island", battery: { battStd: 50000 }, backglass: { backStd: 70000 } },
    { id: "iphone-14-pro", name: "아이폰 14 Pro", series: "14", img: "iphone-pro-island", lcd: { genuine: 270000 }, battery: { battStd: 50000 }, backglass: { backStd: 70000 } },         // [표]
    { id: "iphone-14-plus", name: "아이폰 14 Plus", series: "14", img: "iphone-13", lcd: { genuine: 260000 }, battery: { battStd: 50000 }, backglass: { backStd: 70000 } },       // [표] 14+
    { id: "iphone-14", name: "아이폰 14", series: "14", img: "iphone-13", battery: { battStd: 50000 }, backglass: { backStd: 70000 } },

    { id: "iphone-13-pro-max", name: "아이폰 13 Pro Max", series: "13", img: "iphone-12pro", battery: { battStd: 50000 }, backglass: { backStd: 70000 } },
    { id: "iphone-13-pro", name: "아이폰 13 Pro", series: "13", img: "iphone-12pro", lcd: { genuine: 250000 }, battery: { battStd: 50000 }, backglass: { backStd: 70000 } },         // [표]
    { id: "iphone-13", name: "아이폰 13", series: "13", img: "iphone-13", lcd: { genuine: 190000 }, battery: { battStd: 50000 }, backglass: { backStd: 70000 } },                 // [표]
    { id: "iphone-13-mini", name: "아이폰 13 mini", series: "13", img: "iphone-13", battery: { battStd: 50000 }, backglass: { backStd: 70000 } },

    { id: "iphone-12-pro-max", name: "아이폰 12 Pro Max", series: "12", img: "iphone-12pro", lcd: { genuine: 280000 }, battery: { battStd: 50000 }, backglass: { backStd: 70000 } }, // [표]
    { id: "iphone-12-pro", name: "아이폰 12 Pro", series: "12", img: "iphone-12pro", battery: { battStd: 50000 }, backglass: { backStd: 70000 } },
    { id: "iphone-12", name: "아이폰 12", series: "12", img: "iphone-12", lcd: { genuine: 180000 }, battery: { battStd: 50000 }, backglass: { backStd: 70000 } },                 // [표]
    { id: "iphone-12-mini", name: "아이폰 12 mini", series: "12", img: "iphone-12", lcd: { genuine: 190000 }, battery: { battStd: 50000 }, backglass: { backStd: 70000 } },       // [표]

    { id: "iphone-11-pro-max", name: "아이폰 11 Pro Max", series: "11", img: "iphone-11pro", lcd: { genuine: 230000 }, battery: { battStd: 50000 }, backglass: { backStd: 70000 } }, // [표]
    { id: "iphone-11-pro", name: "아이폰 11 Pro", series: "11", img: "iphone-11pro", battery: { battStd: 50000 }, backglass: { backStd: 70000 } },
    { id: "iphone-11", name: "아이폰 11", series: "11", img: "iphone-11", lcd: { genuine: 140000 }, battery: { battStd: 50000 }, backglass: { backStd: 70000 } },                 // [표]

    { id: "iphone-xs-max", name: "아이폰 XS Max", series: "x", img: "iphone-x", lcd: { genuine: 180000 }, battery: { battStd: 50000 }, backglass: { backStd: 70000 } },          // [표]
    { id: "iphone-xs", name: "아이폰 XS", series: "x", img: "iphone-x", battery: { battStd: 50000 }, backglass: { backStd: 70000 } },
    { id: "iphone-xr", name: "아이폰 XR", series: "x", img: "iphone-xr", lcd: { genuine: 140000 }, battery: { battStd: 50000 }, backglass: { backStd: 70000 } },                  // [표]
    { id: "iphone-x", name: "아이폰 X", series: "x", img: "iphone-x", lcd: { genuine: 100000 }, battery: { battStd: 50000 }, backglass: { backStd: 70000 } },                    // [표]

    { id: "iphone-se3", name: "아이폰 SE (3세대)", series: "se", img: "iphone-home", battery: { battStd: 50000 }, backglass: { backStd: 70000 } },
    { id: "iphone-se2", name: "아이폰 SE (2세대)", series: "se", img: "iphone-home", lcd: { genuine: 100000 }, battery: { battStd: 50000 }, backglass: { backStd: 70000 } },        // [표] SE2
    { id: "iphone-se", name: "아이폰 SE (1세대)", series: "se", img: "iphone-se1", lcd: { genuine: 70000 }, battery: { battStd: 50000 } },          // [표] SE

    { id: "iphone-8-plus", name: "아이폰 8 Plus", series: "old", img: "iphone-home-plus", battery: { battStd: 50000 }, backglass: { backStd: 70000 } },
    { id: "iphone-8", name: "아이폰 8", series: "old", img: "iphone-home", lcd: { genuine: 100000 }, battery: { battStd: 50000 }, backglass: { backStd: 70000 } },                  // [표]
    { id: "iphone-7-plus", name: "아이폰 7 Plus", series: "old", img: "iphone-home-plus", lcd: { genuine: 110000 }, battery: { battStd: 50000 } },        // [표] 7+
    { id: "iphone-7", name: "아이폰 7", series: "old", img: "iphone-home", battery: { battStd: 50000 } },
    { id: "iphone-6s-plus", name: "아이폰 6S Plus", series: "old", img: "iphone-home", lcd: { genuine: 90000 }, battery: { battStd: 50000 } },       // [표] 6S+
    { id: "iphone-6s", name: "아이폰 6S", series: "old", img: "iphone-home", lcd: { genuine: 80000 }, battery: { battStd: 50000 } },                 // [표]
    { id: "iphone-6-plus", name: "아이폰 6 Plus", series: "old", img: "iphone-home", battery: { battStd: 50000 } },
    { id: "iphone-6", name: "아이폰 6", series: "old", img: "iphone-home", lcd: { genuine: 70000 }, battery: { battStd: 50000 } },                   // [표]
  ],

});
