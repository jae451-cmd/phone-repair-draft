/*
 * 매장 정보 + 공통 안내 — 사장님이 고치는 파일
 *
 * 가격은 기기별 파일에 있습니다.
 *   js/prices/iphone.js   아이폰
 *   js/prices/galaxy.js   갤럭시
 *   js/prices/ipad.js     아이패드
 *
 * 단가표 탭 구성(아이폰 3탭 / 갤럭시·아이패드·데이터 복원 3탭)은 js/boards.js
 *
 * 가격 고치는 법
 *   - 모델 줄의 p: { ... } 안 숫자만 바꾸면 됩니다. 예) p: { lcd: 250000 }  →  p: { lcd: 270000 }
 *   - 가격 추가: p: { lcd: 250000, battery: 50000, housing: 50000 } 처럼 쉼표로 이어 쓰기
 *     (항목 이름은 각 기기 파일 맨 위 items 참고: lcd, lcdCompat, battery, batteryHigh, housing,
 *      backglass, frontCam, rearCam, etc, mainboard, water)
 *   - 가격이 없는 항목은 화면에 "문의"로 나옵니다.
 *   - 쉼표(,)와 따옴표를 지우지 않게 주의하세요.
 */
window.REPAIR_DATA = {
  draft: true,
  updated: "2026-12-11",

  shop: {
    name: "향남휴대폰서비스센터",
    phone: "010-7738-5949",          // 간판·매장 포스터 번호 (블로그 repair5949)
    kakao: "",                       // 카카오톡 채널 주소가 생기면 넣기 (넣으면 카톡 버튼이 나타남)
    kakaoId: "repair5949",           // 개인 카톡 ID — 화면에 "카톡 ID"로 표시
    hours: "평일 09:00~21:00 · 토 09:00~20:00",  // TODO: 일요일 확인 (출입문 사진 판독값)
    address: "경기 화성시 향남읍 상신하길로 326, 1층 112호",
    mapQuery: "향남휴대폰서비스센터", // 네이버 지도 검색어
    parking: [
      "건물 주차 최대 5시간 무료",
      "공영주차장 1시간 30분 무료 (액정·배터리 교체 시 추천)",
      "건물 앞 도로변은 오전 11시~오후 3시 주차 가능",
    ],
    extras: "휴대폰 개통·요금제 상담, 중고폰, 데이터 복구도 함께 해요.",
  },


  vatNotice: "부가세 별도",
  disclaimer: "수리하면서 기기 상태에 따라 부품 견적이 추가될 수 있어요.",  // 사장님 말씀: "수리 쪽으로 부품 견적이 추가 갈 수 있어요"
  perks: ["3개월 무상 A/S (자체 불량 시)", "아이폰·갤럭시 대부분 당일 수리", "전 기종 가능"],
};

// 기기별 단가표가 여기에 차례로 들어옵니다 (js/prices/*.js)
window.REPAIR_DEVICES = [];
