import {
  ProductPackage,
  AddonOption,
  RecipeItem,
  ReviewItem,
  FAQItem,
  MembershipTier,
  OrderRecord,
  UserAccount,
} from '../types';

import logoImg from '../assets/images/logo_bomul_open_letters_1794892249474.jpg';
import heroImg from '../assets/images/hero_ginkgo_harvest_1794285336758.jpg';
import packageImg from '../assets/images/product_ginkgo_package_1794285338029.jpg';
import packageB2BImg from '../assets/images/product_ginkgo_five_clear_bags_1794890382603.jpg';
import skewersImg from '../assets/images/dish_ginkgo_skewers_1794285337908.jpg';
import potRiceImg from '../assets/images/dish_ginkgo_pot_rice_1794285338836.jpg';
import farmImg from '../assets/images/farm_ginkgo_orchard_1794285340149.jpg';

export const GINKGO_IMAGES = {
  logo: logoImg,
  hero: heroImg,
  package: packageImg,
  packageB2B: packageB2BImg,
  skewers: skewersImg,
  potRice: potRiceImg,
  farm: farmImg,
};

export const PRODUCT_PACKAGES: ProductPackage[] = [
  {
    id: 'pkg-500g',
    name: '100% 국산 깐 햇은행 500g',
    badge: '가정용 실속',
    weightText: '500g (약 200~220알)',
    countEstimate: '성인 2인 기준 약 15회분',
    price: 14900,
    originalPrice: 18000,
    description: '겉껍질과 속껍질을 100% 탈곡하여 수작업 선별 후 250g 지퍼백 2팩으로 신선 소포장한 실속 구성입니다.',
    packagingDetails: '신선 진공 지퍼백 (250g × 2개) + 보냉 아이스팩',
    imageUrl: GINKGO_IMAGES.package,
    isPopular: false,
  },
  {
    id: 'pkg-1kg',
    name: '100% 국산 깐 햇은행 1kg',
    badge: '베스트 No.1',
    weightText: '1kg (약 400~440알)',
    countEstimate: '4인 가족 기준 약 25회분',
    price: 26900,
    originalPrice: 35000,
    description: '가장 많은 고객들이 선택하시는 베스트셀러. 알이 크고 굵은 햇은행을 250g씩 4팩으로 소분하여 보관이 매우 편리합니다.',
    packagingDetails: '신선 진공 지퍼백 (250g × 4개) + 크라프트 전용박스',
    imageUrl: GINKGO_IMAGES.hero,
    isPopular: true,
  },
  {
    id: 'pkg-gift',
    name: '공주 계룡산 특대과 왕은행 선물세트 1.2kg',
    badge: '명품 선물용',
    weightText: '1.2kg (특대과 엄선)',
    countEstimate: '귀한 분을 위한 품격 선물',
    price: 38000,
    originalPrice: 48000,
    description: '수확량의 상위 5%에 해당하는 특대과 왕은행만을 엄선. 고급 한지 박스와 전통 보자기가방, 감사 카드가 함께 제공됩니다.',
    packagingDetails: '고급 한지 케이스 + 전통 비단 보자기 + 300g × 4팩 진공포장',
    imageUrl: GINKGO_IMAGES.hero,
    isPopular: false,
  },
  {
    id: 'pkg-gourmet',
    name: '햇은행 1kg + 3종 수제 시즈닝 솔트 세트',
    badge: '미식가 에디션',
    weightText: '햇은행 1kg + 소금 3종(각 30g)',
    countEstimate: '홈술 & 이자카야 안주 완벽세트',
    price: 32900,
    originalPrice: 42000,
    description: '은행과 가장 잘 어울리는 신안 천일염, 유기농 구운마늘 소금, 이탈리아 블랙 트러플 솔트를 함께 드리는 미식 패키지입니다.',
    packagingDetails: '은행 250g × 4팩 + 미니 시즈닝 보틀 3종 + 전용 레시피북',
    imageUrl: GINKGO_IMAGES.skewers,
    isPopular: false,
  },
  {
    id: 'pkg-b2b',
    name: '[B2B 업소용] 깐 햇은행 5kg 대용량 벌크',
    badge: '식당·주점 전용',
    weightText: '5kg (약 2,000~2,200알)',
    countEstimate: '이자카야, 일식당, 한정식 납품용',
    price: 110000,
    originalPrice: 140000,
    description: '식당 및 주점 점주님을 위한 급속냉동 콜드체인 벌크 포장. 당일 세척 및 껍질 제거로 조리시간을 획기적으로 줄여줍니다. (세금계산서 발행 가능)',
    packagingDetails: '1kg 진공팩 × 5개 묶음 + 대형 스티로폼 콜드박스',
    imageUrl: GINKGO_IMAGES.packageB2B,
    isPopular: false,
  },
];

export const ADDON_OPTIONS: AddonOption[] = [
  {
    id: 'addon-steamer',
    name: '전자레인지 3분 조리용 전용 실리콘 찜기',
    price: 4500,
    description: '환경호르몬 걱정 없는 BPA-Free 실리콘 용기. 뚜껑 닫고 3분이면 촉촉한 은행구이 완성',
  },
  {
    id: 'addon-salt',
    name: '히말라야 핑크솔트 & 허브 시즈닝 믹스 (50g)',
    price: 2000,
    description: '고소한 은행의 풍미를 2배로 올려주는 프리미엄 구이용 소금',
  },
  {
    id: 'addon-wrap',
    name: '선물용 고급 전통 보자기 포장 & 감사 메시지 카드',
    price: 3000,
    description: '부모님, 은사님, 지인께 감사의 마음을 전할 수 있는 비단 보자기 포장 서비스',
  },
  {
    id: 'addon-ice',
    name: '친환경 은박 보랭백 + 100% 물 아이스팩 추가',
    price: 1000,
    description: '기본 보냉 외 추가 냉기 보존을 원하실 때 선택 (여름철 또는 배송지 장거리 권장)',
  },
];

export const RECIPES_DATA: RecipeItem[] = [
  {
    id: 'recipe-pan',
    title: '고소하고 짭조름한 은행 소금구이',
    category: '혼술 & 안주',
    difficulty: '초급',
    timeMinutes: 3,
    timerSeconds: 180,
    description: '가장 클래식하면서도 은행 본연의 쫀득하고 고소한 맛을 극대화하는 조리법입니다. 겉은 살짝 노릇하고 속은 찰떡처럼 쫀득합니다.',
    imageUrl: GINKGO_IMAGES.hero,
    ingredients: ['보물은행 깐 햇은행 20~25알', '식용유 또는 들기름 1큰술', '꽃소금 또는 맛소금 2꼬집'],
    steps: [
      '달군 프라이팬에 식용유나 들기름 1큰술을 두릅니다.',
      '해동 또는 생은행을 넣고 중약불에서 주걱으로 굴려가며 3분간 노릇하게 볶습니다.',
      '은행 표면이 초록빛에서 맑은 옥색으로 투명해지면 불을 끕니다.',
      '소금을 골고루 뿌려 가볍게 버무린 뒤 따뜻할 때 드세요.',
    ],
    chefTip: '센 불에 볶으면 겉만 타고 속이 익지 않습니다. 반드시 중약불에서 서서히 굴려가며 볶아야 속까지 쫀득해집니다.',
  },
  {
    id: 'recipe-airfryer',
    title: '에어프라이어 180도 톡톡 바삭구이',
    category: '초간편 뚝딱',
    difficulty: '매우 쉬움',
    timeMinutes: 5,
    timerSeconds: 300,
    description: '프라이팬 앞에 서 있을 필요 없이 에어프라이어 바스켓에 넣고 돌리기만 하면 끝! 기름기 없이 담백하고 겉바속촉 식감을 자랑합니다.',
    imageUrl: GINKGO_IMAGES.package,
    ingredients: ['보물은행 깐 햇은행 20~30알', '올리브유 1작은술', '허브솔트 1꼬집'],
    steps: [
      '비닐봉지에 은행과 올리브유 1작은술을 넣고 가볍게 흔들어 코팅합니다.',
      '에어프라이어 바스켓에 종이호일을 깔고 은행이 겹치지 않게 펼칩니다.',
      '180℃로 예열 후 5분간 조리합니다. (중간에 한 번 바스켓을 흔들어 섞어주면 더욱 균일하게 익습니다.)',
      '조리 완료 즉시 허브솔트를 솔솔 뿌려 완성합니다.',
    ],
    chefTip: '오일을 살짝 코팅해주어야 에어프라이어 열풍에 은행 수분이 마르지 않고 겉은 쫀득, 속은 촉촉하게 유지됩니다.',
  },
  {
    id: 'recipe-skewer',
    title: '이자카야식 통마늘 은행 버터 꼬치구이',
    category: '홈이자카야',
    difficulty: '중급',
    timeMinutes: 4,
    timerSeconds: 240,
    description: '버터의 고소한 풍미와 통마늘의 알싸함이 은행의 쌉싸래한 감칠맛과 완벽한 삼위일체를 이루는 고급 주점 스타일 요리입니다.',
    imageUrl: GINKGO_IMAGES.skewers,
    ingredients: ['보물은행 깐 햇은행 15알', '깐 통마늘 6~8개', '무염버터 1조각 (15g)', '꼬치용 대나무 꼬지', '후추 & 굵은 소금 약간'],
    steps: [
      '대나무 꼬치에 통마늘과 은행을 번갈아가며 꿰어줍니다.',
      '팬을 중불로 달구고 버터를 녹인 후 꼬치를 올려줍니다.',
      '버터 향이 배도록 숟가락으로 버터 기름을 끼얹어가며 앞뒤로 4분간 굴려 구워냅니다.',
      '마늘이 노릇하게 익으면 불을 끄고 굵은 바다소금과 통후추를 갈아 올려줍니다.',
    ],
    chefTip: '통마늘이 은행보다 익는 데 오래 걸릴 수 있으므로, 마늘을 전자레인지에 30초 먼저 살짝 돌린 후 꽂으면 익는 속도가 딱 맞습니다.',
  },
  {
    id: 'recipe-potrice',
    title: '제철 보약 솥밥! 프리미엄 영양 은행밥',
    category: '건강 영양식',
    difficulty: '중급',
    timeMinutes: 15,
    timerSeconds: 900,
    description: '쌀알마다 은은한 은행의 향기가 배어들어 밥만 먹어도 달착지근하고 구수한 명품 솥밥입니다. 부모님 영양 식단으로 최고입니다.',
    imageUrl: GINKGO_IMAGES.potRice,
    ingredients: ['불린 멥쌀 2컵', '보물은행 깐 햇은행 20알', '표고버섯 2개', '깐밤 4개', '다시마물 2컵', '달래양념장 (간장, 달래, 참기름)'],
    steps: [
      '무쇠솥이나 냄비에 30분간 불린 쌀과 다시마 우린 물 2컵을 붓습니다.',
      '씻은 햇은행, 슬라이스한 표고버섯, 깐밤을 쌀 위에 정갈하게 올립니다.',
      '뚜껑을 닫고 센불에서 끓이다가 김이 오르면 가장 약한 불로 줄여 12분간 밥을 짓습니다.',
      '불을 끄고 10분간 뜸을 들인 뒤 주걱으로 골고루 섞어 달래양념장과 함께 냅니다.',
    ],
    chefTip: '물 맞춤 시 다시마를 30분 우려낸 감칠맛 육수를 사용하면 조미료 없이도 밥에서 깊은 단맛이 우러납니다.',
  },
  {
    id: 'recipe-microwave',
    title: '우유갑 & 종이봉투 1분 30초 팝콘식 구이',
    category: '초스피드 간식',
    difficulty: '매우 쉬움',
    timeMinutes: 2,
    timerSeconds: 90,
    description: '기름도 프라이팬도 필요 없는 자취생 & 바쁜 현대인을 위한 기적의 1분 30초 레시피. 깨끗한 종이봉투만 있으면 완성됩니다.',
    imageUrl: GINKGO_IMAGES.package,
    ingredients: ['보물은행 깐 햇은행 15알', '크라프트 종이봉투 또는 깨끗한 빈 우유갑', '소금 1꼬집'],
    steps: [
      '깨끗한 종이봉투에 은행 15알과 소금 한 꼬집을 넣습니다.',
      '봉투 입구를 2~3번 단단히 접어 내용물이 튀지 않게 봉합니다.',
      '전자레인지 700W 기준 1분 20초~1분 30초 돌려줍니다.',
      '전자레인지 속에서 타닥타닥 소리가 나며 다 익으면 꺼내어 가볍게 흔든 뒤 드시면 됩니다.',
    ],
    chefTip: '한 번에 너무 많은 양을 돌리지 마시고 15알 내외로 돌려야 터지지 않고 속까지 고르게 익습니다.',
  },
];

export const REVIEWS_DATA: ReviewItem[] = [
  {
    id: 'rev-1',
    author: '김*희',
    rating: 5,
    date: '2026.10.28',
    packageBought: '100% 국산 깐 햇은행 1kg',
    content: '매년 은행 철마다 껍질 까느라 손에서 냄새나고 망치로 두드리느라 고생했는데, 이렇게 겉껍질 속껍질까지 깨끗하게 깐 상태로 오니까 신세계예요! 알도 크고 쫀득쫀득 에어프라이어에 소금 살짝 쳐서 구우니 아이 아빠가 맥주 안주로 매일 찾네요. 250g씩 지퍼백 소포장된 것도 냉동실 보관하기 너무 좋습니다.',
    helpfulCount: 42,
    hasPhoto: true,
    photoUrl: GINKGO_IMAGES.skewers,
  },
  {
    id: 'rev-2',
    author: '박*훈',
    rating: 5,
    date: '2026.11.02',
    packageBought: '공주 계룡산 특대과 왕은행 선물세트 1.2kg',
    content: '시골 부모님 기관지 기침에 은행이 좋다고 해서 선물용 세트로 주문했습니다. 보자기에 정성껏 싸여서 오고 알이 일반 시중 은행이랑 비교가 안 되게 굵고 튼실합니다. 부모님이 밥 지을 때마다 넣어 드시는데 밥맛이 너무 구수하다고 고맙다 하시네요. 명절마다 꼭 여기서 재주문할 생각입니다.',
    helpfulCount: 29,
    hasPhoto: true,
    photoUrl: GINKGO_IMAGES.potRice,
  },
  {
    id: 'rev-3',
    author: '최*영 (이자카야 슌 대표)',
    rating: 5,
    date: '2026.11.05',
    packageBought: '[B2B 업소용] 깐 햇은행 5kg 대용량 벌크',
    content: '매장에서 꼬치구이 안주로 은행 꼬치가 나가는데, 주방 인력이 껍질 까는 데만 하루 1시간 이상 썼었습니다. 보물은행 B2B 제품으로 바꾼 뒤 주방 로스가 전혀 없고 손님들도 은행이 왜 이렇게 달고 쫀득하냐고 물어보십니다. 신선 콜드체인 배송 확실하고 계산서 발행도 빨라서 정기 납품 계약했습니다.',
    helpfulCount: 18,
    hasPhoto: true,
    photoUrl: GINKGO_IMAGES.package,
  },
  {
    id: 'rev-4',
    author: '이*정',
    rating: 5,
    date: '2026.11.07',
    packageBought: '햇은행 1kg + 3종 수제 시즈닝 솔트 세트',
    content: '트러플 솔트랑 은행 조합이 이렇게 좋을 줄 몰랐어요! 와인 안주로 통마늘이랑 버터에 볶아서 트러플 소금 톡톡 뿌렸더니 고급 레스토랑 코스요리 부럽지 않네요. 갓 수확한 햇은행이라 옥빛 색깔도 영롱하고 잡내 하나 없이 신선합니다.',
    helpfulCount: 15,
    hasPhoto: false,
  },
  {
    id: 'rev-5',
    author: '정*우',
    rating: 4,
    date: '2026.11.08',
    packageBought: '100% 국산 깐 햇은행 500g',
    content: '오후 1시에 주문했는데 다음 날 아침 우체국 택배로 아이스박스에 얼음팩 꽁꽁 얼려진 채 도착했습니다. 포장 상태 매우 깔끔하고 신선해요. 알맹이 크기도 고르고 좋습니다. 다 먹고 다음엔 1kg로 시킬게요!',
    helpfulCount: 9,
    hasPhoto: false,
  },
];

export const FAQS_DATA: FAQItem[] = [
  {
    id: 'faq-1',
    category: '보관/유통',
    question: '수령 후 어떻게 보관해야 가장 오래 신선하게 먹을 수 있나요?',
    answer: '제품을 수령하신 즉시 밀봉된 지퍼백 상태 그대로 영하 18℃ 이하의 냉동실에 보관해 주시는 것이 가장 좋습니다. 250g씩 소분되어 있어 필요한 만큼만 꺼내 쓰실 수 있으며, 냉동 보관 시 수확 당일의 쫀득한 식감과 영양을 최대 1년(12개월) 동안 변함없이 즐기실 수 있습니다.',
  },
  {
    id: 'faq-2',
    category: '조리/섭취',
    question: '하루에 몇 알까지 먹는 것이 안전한가요? (권장 섭취량)',
    answer: '은행에는 유익한 성분과 함께 천연 성분인 메틸피리독신(MPN)이 소량 함유되어 있어 반드시 가열 조리 후 섭취하셔야 합니다. 식약처 및 영양학적 권장 섭취량은 [성인 기준 하루 10~15알], [만 12세 이하 어린이 기준 하루 3~5알]입니다. 유아(만 3세 이하)의 경우 섭취를 삼가는 것이 좋습니다.',
  },
  {
    id: 'faq-3',
    category: '품질/인증',
    question: '정말 겉껍질과 속껍질(속껍질피)까지 전부 벗겨져서 오나요?',
    answer: '네, 100% 완벽하게 탈피 및 탈곡된 상태입니다. 보물은행은 특허 출원된 무상해 탈피 공법과 암반수 버블 세척 기술로 은행 특유의 겉껍질뿐 아니라 조리 시 떫은맛을 내는 얇은 속껍질까지 깨끗하게 분리하였습니다. 손에 특유의 은행 냄새가 묻거나 망치를 사용할 필요 없이 봉지만 개봉하여 바로 조리하시면 됩니다.',
  },
  {
    id: 'faq-4',
    category: '조리/섭취',
    question: '냉동된 은행을 조리할 때 해동을 미리 해야 하나요?',
    answer: '해동할 필요 없이 냉동 상태 그대로 프라이팬이나 에어프라이어에 넣고 바로 조리하시면 됩니다! 오히려 해동 과정 없이 바로 가열 조리하셔야 은행 속 수분이 보존되어 더욱 촉촉하고 쫀득한 옥빛 찰기를 맛보실 수 있습니다.',
  },
  {
    id: 'faq-5',
    category: '배송/대량구매',
    question: '오늘 주문하면 언제 배송 출발하나요?',
    answer: '평일 오후 2시 이전 결제 완료 건은 충남 공주 과수원 산지에서 당일 수확·선별·진공포장을 거쳐 우체국 택배 콜드체인으로 당일 즉시 발송됩니다. 대부분의 지역에서 주문 다음 날 바로 신선하게 수령하실 수 있습니다.',
  },
  {
    id: 'faq-6',
    category: '배송/대량구매',
    question: '식당, 이자카야, 주점 등 사업자 대량 구매와 세금계산서 발행이 가능한가요?',
    answer: '네, 물론 가능합니다! 사업자 회원을 위해 5kg, 10kg, 20kg 단위의 벌크 정기 납품 및 할인 혜택을 제공하고 있습니다. 주문 시 사업자등록번호를 기재해 주시거나 [B2B 대량구매 문의]를 통해 전자세금계산서 발급 및 월정기 배송 계약을 체결하실 수 있습니다.',
  },
];

export const MEMBERSHIP_TIERS: MembershipTier[] = [
  {
    id: 'ginkgo',
    name: '은행',
    minSpent: 0,
    discountRate: 0,
    pointRuleText: '결제금액 100원당 1P 적립',
    perkSummary: '산지직송 전 상품 무료배송 · 기본 신선 보냉 포장',
    badgeClass: 'bg-brand-green/10 text-brand-darkgreen border-brand-green/30',
  },
  {
    id: 'silver',
    name: '은은행',
    minSpent: 50000,
    discountRate: 3,
    pointRuleText: '결제금액 100원당 1P 적립',
    perkSummary: '전 상품 상시 3% 추가 할인 · 제철 레시피 카드 증정',
    badgeClass: 'bg-stone-200 text-stone-800 border-stone-300',
  },
  {
    id: 'gold',
    name: '금은행',
    minSpent: 150000,
    discountRate: 5,
    pointRuleText: '결제금액 100원당 1P 적립',
    perkSummary: '전 상품 상시 5% 추가 할인 · 친환경 은박 보랭백 무료 업그레이드',
    badgeClass: 'bg-amber-100 text-amber-900 border-amber-300',
  },
  {
    id: 'premium',
    name: '프리미엄은행',
    minSpent: 300000,
    discountRate: 8,
    pointRuleText: '결제금액 100원당 1P 적립',
    perkSummary: '전 상품 상시 8% VIP 할인 · 공주 특대과 우선 선별 & 무료 보자기 포장',
    badgeClass: 'bg-stone-900 text-amber-300 border-amber-400/50',
  },
];

export function getTierBySpent(totalSpent: number): MembershipTier {
  let matched = MEMBERSHIP_TIERS[0];
  for (const tier of MEMBERSHIP_TIERS) {
    if (totalSpent >= tier.minSpent) {
      matched = tier;
    }
  }
  return matched;
}

export function getNextTier(totalSpent: number): MembershipTier | null {
  for (const tier of MEMBERSHIP_TIERS) {
    if (totalSpent < tier.minSpent) {
      return tier;
    }
  }
  return null;
}

export const INITIAL_DEMO_ORDERS: OrderRecord[] = [
  {
    orderNumber: 'BO-20261112-4910',
    orderDate: '2026. 11. 12.',
    customerName: '김보물',
    phone: '010-1234-5678',
    address: '(06236) 서울특별시 강남구 테헤란로 152 12층 1204호',
    deliveryDatePreference: '당일 산지 즉시 출발 (익일 도착 보장)',
    deliveryMemo: '문 앞에 놓아주시고 문자 남겨주세요.',
    paymentMethod: '카카오페이',
    items: [
      {
        id: 'demo-order-item-1',
        packageItem: PRODUCT_PACKAGES[1],
        quantity: 1,
        selectedAddons: [],
      },
    ],
    totalAmount: 26900,
    discountAmount: 0,
    tierDiscountAmount: 0,
    pointsUsed: 0,
    pointsEarned: 269,
    shippingFee: 0,
    status: 'shipped',
    trackingNumber: 'POST-6892-4192-3301',
  },
  {
    orderNumber: 'BO-20261028-3105',
    orderDate: '2026. 10. 28.',
    customerName: '김보물',
    phone: '010-1234-5678',
    address: '(06236) 서울특별시 강남구 테헤란로 152 12층 1204호',
    deliveryDatePreference: '당일 산지 즉시 출발 (익일 도착 보장)',
    deliveryMemo: '경비실에 맡겨주세요.',
    paymentMethod: '네이버페이',
    items: [
      {
        id: 'demo-order-item-2',
        packageItem: PRODUCT_PACKAGES[2],
        quantity: 1,
        selectedAddons: [],
      },
    ],
    totalAmount: 38000,
    discountAmount: 0,
    tierDiscountAmount: 0,
    pointsUsed: 0,
    pointsEarned: 380,
    shippingFee: 0,
    status: 'delivered',
    trackingNumber: 'POST-6892-1104-8829',
  },
];

export const DEFAULT_USER_ACCOUNT: UserAccount = {
  isLoggedIn: true,
  name: '김보물',
  phone: '010-1234-5678',
  email: 'bomul@example.kr',
  points: 649,
  totalSpent: 64900,
  pointHistory: [
    {
      id: 'pt-1',
      date: '2026. 11. 12.',
      description: '주문 적립 (BO-20261112-4910 · 26,900원 결제)',
      amount: 269,
      type: 'earn',
    },
    {
      id: 'pt-2',
      date: '2026. 10. 28.',
      description: '주문 적립 (BO-20261028-3105 · 38,000원 결제)',
      amount: 380,
      type: 'earn',
    },
  ],
};
