/*
 * 단가표 구성 — 페이지에 단가표가 두 개 있고, 각각 폴더 탭 3장씩 있습니다.
 *   위: 아이폰 수리 단가표  /  아래: 갤럭시 · 아이패드 수리 단가표 (+ 데이터 복원)
 *
 * 탭 하나 = { id, label(탭 이름), sub(탭 아래 작은 글씨), device(모델 목록), items(보여줄 항목 순서) }
 *   - items 의 키는 js/prices/<기기>.js 의 items 에 있는 이름입니다.
 *   - card: 모델 카드에 미리 보여줄 항목 (최대 3개 권장)
 *   - note: 견적 아래 노란 안내
 *   - device 가 없는 탭(데이터 복원)은 모델 목록 없이 안내 카드만 나옵니다.
 * 탭 id 는 공유 링크에 쓰이니 바꾸지 마세요 (예: index.html?tab=iphone-parts&model=iphone-15).
 */
window.REPAIR_BOARDS = [
  {
    id: "pricing",
    eyebrow: "한눈에 보는 수리비",
    title: "<em>아이폰</em> 수리 단가표",
    tabs: [
      {
        id: "iphone-lcd", label: "액정 · 배터리", sub: "정품·호환성 액정, 배터리, 고용량 배터리",
        device: "iphone", items: ["lcd", "lcdCompat", "battery", "batteryHigh"], card: ["lcd", "battery"],
      },
      {
        id: "iphone-parts", label: "하우징 · 카메라", sub: "하우징, 후면 유리, 전·후면 카메라, 기타 부품",
        device: "iphone", items: ["housing", "backglass", "frontCam", "rearCam", "etc"], card: ["housing", "backglass", "rearCam"],
      },
      {
        id: "iphone-board", label: "메인보드 · 침수", sub: "메인보드 수리, 침수 세척",
        device: "iphone", items: ["mainboard", "water"], card: ["mainboard", "water"],
      },
    ],
  },
  {
    id: "pricing-more",
    eyebrow: "한눈에 보는 수리비",
    title: "<em>갤럭시 · 아이패드</em> 수리 단가표",
    tabs: [
      {
        id: "galaxy", label: "갤럭시", sub: "정품·호환성 액정, 배터리, 후면 유리",
        device: "galaxy", items: ["lcd", "lcdCompat", "battery", "backglass"], card: ["lcd", "battery"],
        note: "유리만 깨지고 화면은 멀쩡하다면 액정 통째 교체 대신 유리 복원으로 60~80% 저렴하게 고칠 수 있어요 (매장 안내 기준). 가능한지 전화⁠·⁠문자로 먼저 물어봐 주세요.",
      },
      {
        id: "ipad", label: "아이패드", sub: "정품 액정, 배터리, 기타 부품, 메인보드",
        device: "ipad", items: ["lcd", "battery", "etc", "mainboard"], card: ["lcd", "battery"],
        note: "아이패드는 부품을 주문한 뒤 수리해요. 기종을 알려주시면 부품 도착 일정과 금액을 함께 안내해 드려요.",
      },
      {
        id: "data", label: "데이터 복원", sub: "아이폰 · 갤럭시 · 아이패드 전 모델",
        info: {
          title: "전 모델 데이터 복원",
          price: "복원 비용 문의",
          lines: [
            "액정 파손 · 침수 · 전원 불량으로 켜지지 않는 폰도 상담해 드려요.",
            "기기 상태를 직접 확인한 뒤 복원 가능 여부와 비용을 안내해 드려요.",
          ],
        },
      },
    ],
  },
];
