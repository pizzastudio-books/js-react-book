export const products = [
  {
    id: 1,
    name: "무선 키보드",
    price: 39000,
    category: "주변기기",
    desc: "조용한 타건감의 저소음 무선 키보드. 입문용으로 좋습니다.",
  },
  {
    id: 2,
    name: "버티컬 마우스",
    price: 29000,
    category: "주변기기",
    desc: "손목이 편한 세로형 마우스. 오래 코딩할 때 좋습니다.",
  },
  {
    id: 3,
    name: "27인치 모니터",
    price: 199000,
    category: "디스플레이",
    desc: "넓은 화면으로 코드를 한눈에 봅니다. 듀얼 모니터의 시작.",
  },
  {
    id: 4,
    name: "노트북 거치대",
    price: 24000,
    category: "액세서리",
    desc: "시선을 높여 목을 편하게. 가벼운 알루미늄 소재.",
  },
];

// 주소에서 읽은 id는 글자라서 Number로 바꿔 비교합니다.
export function findProductById(id) {
  return products.find((p) => p.id === Number(id));
}
