/*
 * 아이폰 단가표 — 가격 고치는 법은 js/shop.js 맨 위 설명 참고.
 * ⚠ 초안 데이터: 액정은 단가표 이미지 값. 나머지 항목은 사장님께 기종별 단가 받으면 채우기.
 * 배터리: 배터리 교체 포스터 기준 "5만원부터"(지원 기종 전체). 17 Air는 포스터에 없어 문의.
 * 뒷유리: 매장 블로그 공지 "뒷유리 7만~" 기준 시작가. 후면이 알루미늄인 기종(6~7, SE1)과 17 Pro·Pro Max·Air는 문의.
 * img: assets/phones/<img>.webp 사진 (디자인이 같은 기종끼리 한 장 공유)
 */
window.REPAIR_DEVICES.push({
  id: "iphone",
  label: "아이폰",
  searchHint: "예: 15 프로, 12 mini",

  // 수리 항목 — 모델의 p: { 항목키: 가격 } 으로 가격을 넣습니다. 가격이 없으면 "문의".
  //   from: true 이면 "5만원부터"처럼 시작가로 표시 · short 는 모델 카드에 쓰는 짧은 이름
  //   어느 탭에 어떤 항목이 보이는지는 js/boards.js 에서 정합니다.
  items: {
    lcd:         { label: "정품 액정", short: "정품액정", sub: "정품 추출 액정", tag: "lcd", badge: "추천" },
    lcdCompat:   { label: "호환성 액정", short: "호환액정", sub: "내구성은 약하나 저렴", tag: "lcd" },
    battery:     { label: "배터리", short: "배터리", sub: "일반 용량 · 기종별 금액 상이", tag: "battery", from: true },
    batteryHigh: { label: "고용량 배터리", short: "고용량", sub: "더 오래 쓰는 대용량", tag: "battery", from: true },
    housing:     { label: "하우징", short: "하우징", sub: "테두리 · 몸체 교체", tag: "part" },
    backglass:   { label: "후면 유리", short: "후면유리", sub: "뒷면 유리 깨짐 · 기종별 금액 상이", tag: "part", from: true },
    frontCam:    { label: "전면 카메라", short: "전면캠", sub: "셀카 카메라 불량", tag: "part" },
    rearCam:     { label: "후면 카메라", short: "후면캠", sub: "카메라 초점 · 흔들림 · 안 켜짐", tag: "part" },
    etc:         { label: "기타 부품", short: "기타부품", sub: "충전 단자 · 버튼 · 스피커 등", tag: "part", from: true },
    mainboard:   { label: "메인보드", short: "메인보드", sub: "전원 · 부팅 불량 등 기판 수리", tag: "board", from: true },
    water:       { label: "침수 세척", short: "침수세척", sub: "물에 빠진 폰 분해 세척", tag: "board" },
  },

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

  // 모델별 가격: p: { lcd: 정품 액정, battery: 배터리, backglass: 후면 유리, ... } (항목키는 위 items 참고)
  // 출처 표시: [표] 단가표 이미지, [문자] 실제 문자 견적
  models: [
    { id: "iphone-17-pro-max", name: "아이폰 17 Pro Max", series: "17", img: "iphone-17pro", p: { lcd: 590000, battery: 50000 } }, // [표]
    { id: "iphone-17-pro", name: "아이폰 17 Pro", series: "17", img: "iphone-17pro", p: { lcd: 520000, battery: 50000 } },         // [표]
    { id: "iphone-17-air", name: "아이폰 17 Air", series: "17", img: "iphone-17air", p: { lcd: 550000 } },         // [표]
    { id: "iphone-17", name: "아이폰 17", series: "17", img: "iphone-16", p: { battery: 50000, backglass: 70000 } },

    { id: "iphone-16-pro-max", name: "아이폰 16 Pro Max", series: "16", img: "iphone-pro-island", p: { lcd: 520000, battery: 50000, backglass: 70000 } }, // [표]
    { id: "iphone-16-pro", name: "아이폰 16 Pro", series: "16", img: "iphone-pro-island", p: { lcd: 420000, battery: 50000, backglass: 70000 } },         // [표]
    { id: "iphone-16-plus", name: "아이폰 16 Plus", series: "16", img: "iphone-16", p: { battery: 50000, backglass: 70000 } },
    { id: "iphone-16", name: "아이폰 16", series: "16", img: "iphone-16", p: { lcd: 320000, battery: 50000, backglass: 70000 } },                 // [표]
    { id: "iphone-16e", name: "아이폰 16e", series: "16", img: "iphone-16e", p: { battery: 50000, backglass: 70000 } },

    { id: "iphone-15-pro-max", name: "아이폰 15 Pro Max", series: "15", img: "iphone-pro-island", p: { lcd: 390000, battery: 50000, backglass: 70000 } }, // [표]
    { id: "iphone-15-pro", name: "아이폰 15 Pro", series: "15", img: "iphone-pro-island", p: { battery: 50000, backglass: 70000 } },
    { id: "iphone-15-plus", name: "아이폰 15 Plus", series: "15", img: "iphone-15", p: { lcd: 260000, battery: 50000, backglass: 70000 } },       // [표] 15+
    { id: "iphone-15", name: "아이폰 15", series: "15", img: "iphone-15", p: { lcd: 250000, battery: 50000, backglass: 70000 } },                 // [표]

    { id: "iphone-14-pro-max", name: "아이폰 14 Pro Max", series: "14", img: "iphone-pro-island", p: { battery: 50000, backglass: 70000 } },
    { id: "iphone-14-pro", name: "아이폰 14 Pro", series: "14", img: "iphone-pro-island", p: { lcd: 270000, battery: 50000, backglass: 70000 } },         // [표]
    { id: "iphone-14-plus", name: "아이폰 14 Plus", series: "14", img: "iphone-13", p: { lcd: 260000, battery: 50000, backglass: 70000 } },       // [표] 14+
    { id: "iphone-14", name: "아이폰 14", series: "14", img: "iphone-13", p: { battery: 50000, backglass: 70000 } },

    { id: "iphone-13-pro-max", name: "아이폰 13 Pro Max", series: "13", img: "iphone-12pro", p: { battery: 50000, backglass: 70000 } },
    { id: "iphone-13-pro", name: "아이폰 13 Pro", series: "13", img: "iphone-12pro", p: { lcd: 250000, battery: 50000, backglass: 70000 } },         // [표]
    { id: "iphone-13", name: "아이폰 13", series: "13", img: "iphone-13", p: { lcd: 190000, battery: 50000, backglass: 70000 } },                 // [표]
    { id: "iphone-13-mini", name: "아이폰 13 mini", series: "13", img: "iphone-13", p: { battery: 50000, backglass: 70000 } },

    { id: "iphone-12-pro-max", name: "아이폰 12 Pro Max", series: "12", img: "iphone-12pro", p: { lcd: 280000, battery: 50000, backglass: 70000 } }, // [표]
    { id: "iphone-12-pro", name: "아이폰 12 Pro", series: "12", img: "iphone-12pro", p: { battery: 50000, backglass: 70000 } },
    { id: "iphone-12", name: "아이폰 12", series: "12", img: "iphone-12", p: { lcd: 180000, battery: 50000, backglass: 70000 } },                 // [표]
    { id: "iphone-12-mini", name: "아이폰 12 mini", series: "12", img: "iphone-12", p: { lcd: 190000, battery: 50000, backglass: 70000 } },       // [표]

    { id: "iphone-11-pro-max", name: "아이폰 11 Pro Max", series: "11", img: "iphone-11pro", p: { lcd: 230000, battery: 50000, backglass: 70000 } }, // [표]
    { id: "iphone-11-pro", name: "아이폰 11 Pro", series: "11", img: "iphone-11pro", p: { battery: 50000, backglass: 70000 } },
    { id: "iphone-11", name: "아이폰 11", series: "11", img: "iphone-11", p: { lcd: 140000, battery: 50000, backglass: 70000 } },                 // [표]

    { id: "iphone-xs-max", name: "아이폰 XS Max", series: "x", img: "iphone-x", p: { lcd: 180000, battery: 50000, backglass: 70000 } },          // [표]
    { id: "iphone-xs", name: "아이폰 XS", series: "x", img: "iphone-x", p: { battery: 50000, backglass: 70000 } },
    { id: "iphone-xr", name: "아이폰 XR", series: "x", img: "iphone-xr", p: { lcd: 140000, battery: 50000, backglass: 70000 } },                  // [표]
    { id: "iphone-x", name: "아이폰 X", series: "x", img: "iphone-x", p: { lcd: 100000, battery: 50000, backglass: 70000 } },                    // [표]

    { id: "iphone-se3", name: "아이폰 SE (3세대)", series: "se", img: "iphone-home", p: { battery: 50000, backglass: 70000 } },
    { id: "iphone-se2", name: "아이폰 SE (2세대)", series: "se", img: "iphone-home", p: { lcd: 100000, battery: 50000, backglass: 70000 } },        // [표] SE2
    { id: "iphone-se", name: "아이폰 SE (1세대)", series: "se", img: "iphone-se1", p: { lcd: 70000, battery: 50000 } },          // [표] SE

    { id: "iphone-8-plus", name: "아이폰 8 Plus", series: "old", img: "iphone-home-plus", p: { battery: 50000, backglass: 70000 } },
    { id: "iphone-8", name: "아이폰 8", series: "old", img: "iphone-home", p: { lcd: 100000, battery: 50000, backglass: 70000 } },                  // [표]
    { id: "iphone-7-plus", name: "아이폰 7 Plus", series: "old", img: "iphone-home-plus", p: { lcd: 110000, battery: 50000 } },        // [표] 7+
    { id: "iphone-7", name: "아이폰 7", series: "old", img: "iphone-home", p: { battery: 50000 } },
    { id: "iphone-6s-plus", name: "아이폰 6S Plus", series: "old", img: "iphone-home-plus", p: { lcd: 90000, battery: 50000 } },       // [표] 6S+
    { id: "iphone-6s", name: "아이폰 6S", series: "old", img: "iphone-home", p: { lcd: 80000, battery: 50000 } },                 // [표]
    { id: "iphone-6-plus", name: "아이폰 6 Plus", series: "old", img: "iphone-home-plus", p: { battery: 50000 } },
    { id: "iphone-6", name: "아이폰 6", series: "old", img: "iphone-home", p: { lcd: 70000, battery: 50000 } },                   // [표]
  ],

});
