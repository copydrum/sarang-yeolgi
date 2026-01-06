import { PRODUCTS, NAV_LINKS } from "@/constants";
import Link from "next/link";

// Generate static params for categories
export function generateStaticParams() {
    return [
        { category: "gas-range" },
        { category: "stainless" },
        { category: "parts" },
        { category: "custom" },
    ];
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
    const { category } = await params;
    const categoryProducts = PRODUCTS.filter(p => p.category === category);

    // Find category title
    const categoryInfo = NAV_LINKS.find(link => link.href.includes(category));
    const title = categoryInfo ? categoryInfo.name : category.toUpperCase();

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="mb-12">
                <h1 className="text-4xl font-bold mb-4 text-gray-900">{title}</h1>
                <p className="text-gray-600">최고의 품질과 내구성을 자랑하는 사랑열기의 {title} 제품군입니다.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {categoryProducts.map((product) => (
                    <div key={product.id} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-all duration-300 border border-gray-100 group">
                        <div className="relative h-64 bg-gray-100 overflow-hidden">
                            {/* Image Placeholder - Replace with Next/Image */}
                            <div className="absolute inset-0 flex items-center justify-center text-gray-400 bg-gray-200 group-hover:scale-105 transition-transform duration-500">
                                <span className="text-lg font-medium">{product.name} 이미지</span>
                            </div>
                            <div className="absolute top-4 right-4 bg-primary text-white text-xs font-bold px-2 py-1 rounded">
                                주문제작
                            </div>
                        </div>

                        <div className="p-6">
                            <h3 className="text-xl font-bold mb-2 text-gray-900 group-hover:text-primary transition-colors">{product.name}</h3>
                            <p className="text-gray-600 mb-6 text-sm line-clamp-2 h-10">{product.description}</p>

                            <div className="bg-gray-50 rounded-lg p-4 mb-6 space-y-2 text-sm">
                                <div className="flex justify-between">
                                    <span className="font-semibold text-gray-500">사이즈</span>
                                    <span className="text-gray-900 font-medium">{product.size}</span>
                                </div>
                                {product.options && (
                                    <div className="flex justify-between">
                                        <span className="font-semibold text-gray-500">옵션</span>
                                        <span className="text-gray-900 text-right max-w-[60%]">{product.options.join(", ")}</span>
                                    </div>
                                )}
                            </div>

                            <Link
                                href={`/inquiry?product=${product.name}`}
                                className="block w-full bg-white border-2 border-secondary text-secondary font-bold text-center py-3 rounded-lg hover:bg-secondary hover:text-white transition-all"
                            >
                                견적 문의하기
                            </Link>
                        </div>
                    </div>
                ))}
            </div>

            {categoryProducts.length === 0 && (
                <div className="text-center py-32 bg-gray-50 rounded-xl border border-dashed border-gray-300">
                    <p className="text-xl text-gray-500 mb-2">등록된 제품이 없습니다.</p>
                    <p className="text-gray-400">관리자에게 문의해주세요.</p>
                </div>
            )}
        </div>
    );
}
