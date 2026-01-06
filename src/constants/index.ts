export const COMPANY_INFO = {
    name: "사랑열기 (Sarang Yeolgi)",
    slogan: "업소용 주방기기 & 스테인리스 제품 생산전문업체 (153 사랑열기)",
    ceo: "조성용",
    established: "1992-11-01",
    address: "대전광역시 대덕구 방두말4길 15 (평촌동)",
    tel: "042-933-3212",
    fax: "042-933-3213",
    mobile: "010-5567-0807",
    email: "sychowith@gmail.com",
    businessNumber: "306-31-78638",
};

export const NAV_LINKS = [
    { name: "회사소개", href: "/about" },
    {
        name: "가스렌지",
        href: "/products/gas-range",
        subItems: [
            { name: "낮은렌지", href: "/products/gas-range/low" },
            { name: "높은렌지", href: "/products/gas-range/high" },
            { name: "탕렌지 / 면렌지", href: "/products/gas-range/noodle" },
            { name: "그리들 / 그릴러 / 숯불구이기 / 해면기", href: "/products/gas-range/griddle" },
        ],
    },
    {
        name: "스텐제품",
        href: "/products/stainless",
        subItems: [
            { name: "작업대 (1단/2단)", href: "/products/stainless/worktable" },
            { name: "싱크대", href: "/products/stainless/sink" },
            { name: "벽선반 / 상부선반 / 다단식선반", href: "/products/stainless/shelf" },
            { name: "세척싱크 / 잔반처리대 / 가스대 / 캐비넷", href: "/products/stainless/etc" },
        ],
    },
    { name: "부품", href: "/products/parts" },
    { name: "맞춤 발주 제품", href: "/products/custom" },
    { name: "견적문의", href: "/inquiry" },
];

export const PRODUCTS = [
    {
        id: "low-range-450",
        category: "gas-range",
        subCategory: "low",
        name: "낮은렌지 450",
        size: "450x600x450",
        image: "low_range_450.jpg",
        description: "강력한 화력의 업소용 낮은 렌지. 좁은 공간에서도 효율적인 조리가 가능합니다.",
        options: ["LNG", "LPG"],
    },
    {
        id: "low-range-600",
        category: "gas-range",
        subCategory: "low",
        name: "낮은렌지 600",
        size: "600x600x450",
        image: "low_range_600.jpg",
        description: "대형 솥 사용이 가능한 넉넉한 사이즈의 낮은 렌지.",
        options: ["LNG", "LPG"],
    },
    {
        id: "high-range-2",
        category: "gas-range",
        subCategory: "high",
        name: "높은렌지 2구",
        size: "900x600x800",
        image: "high_range_2.jpg",
        description: "다양한 조리가 가능한 2구 높은 렌지. 버너 및 상판 옵션 선택 가능.",
        options: ["버너: 일반/시그마", "상판: 주물/철/스텐"],
    },
    {
        id: "sink-1200",
        category: "stainless",
        subCategory: "sink",
        name: "1조 싱크대 1200",
        size: "1200x600x800",
        image: "sink_1200.jpg",
        description: "내구성이 뛰어난 스테인리스 1조 싱크대.",
        options: ["수전 위치 변경 가능"],
    },
];
