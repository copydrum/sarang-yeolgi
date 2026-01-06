import { COMPANY_INFO } from "@/constants";

export default function AboutPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center mb-16 animate-fade-in-up">
                <h1 className="text-4xl font-bold mb-6 text-gray-900">회사소개</h1>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                    "30년의 노하우로 주방의 혁신을 만듭니다."<br />
                    사랑열기는 고객 여러분의 성공적인 비즈니스를 위해 최선을 다하고 있습니다.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20 animate-fade-in-up delay-100">
                <div className="bg-gray-200 h-[400px] rounded-xl overflow-hidden relative shadow-lg">
                    {/* CEO Image or Company Image Placeholder */}
                    <div className="absolute inset-0 flex items-center justify-center text-gray-500 font-bold text-lg bg-gradient-to-br from-gray-100 to-gray-300">
                        회사 전경 / 대표 사진
                    </div>
                </div>
                <div>
                    <h2 className="text-2xl font-bold mb-6 text-primary">인사말</h2>
                    <div className="space-y-4 text-gray-600 leading-relaxed text-justify">
                        <p>
                            안녕하십니까? 사랑열기 대표 {COMPANY_INFO.ceo}입니다.
                        </p>
                        <p>
                            저희 사랑열기는 1992년 설립 이래 지난 30여 년간 오직 업소용 주방기기 및 스테인리스 제품 생산 외길을 걸어왔습니다.
                            급변하는 외식 산업 환경 속에서도 끊임없는 기술 개발과 품질 혁신을 통해 고객 여러분께 최고의 제품을 공급하고자 노력해왔습니다.
                        </p>
                        <p>
                            특히 조달청 나라장터 등록업체로서 관공서, 학교, 대형 급식소 등 다양한 현장에 검증된 제품을 납품하며 그 기술력을 인정받고 있습니다.
                            단순한 기기 판매를 넘어, 효율적인 주방 동선 설계부터 맞춤 제작, 시공, 그리고 철저한 사후관리까지 책임지는 One-Stop 서비스를 제공합니다.
                        </p>
                        <p>
                            앞으로도 초심을 잃지 않고, 고객의 입장에서 생각하며 더 나은 주방 환경을 만드는 데 앞장서겠습니다.
                            감사합니다.
                        </p>
                    </div>
                    <div className="mt-8">
                        <p className="font-bold text-gray-900 text-right">
                            사랑열기 대표 <span className="text-xl ml-2">{COMPANY_INFO.ceo}</span>
                        </p>
                    </div>
                </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8 md:p-12 animate-fade-in-up delay-200 border border-gray-100">
                <h2 className="text-2xl font-bold mb-8 text-center text-gray-900">회사 개요</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 max-w-4xl mx-auto">
                    <div className="flex border-b border-gray-200 pb-2">
                        <span className="w-32 font-bold text-gray-700">상호명</span>
                        <span className="text-gray-600">{COMPANY_INFO.name}</span>
                    </div>
                    <div className="flex border-b border-gray-200 pb-2">
                        <span className="w-32 font-bold text-gray-700">대표자</span>
                        <span className="text-gray-600">{COMPANY_INFO.ceo}</span>
                    </div>
                    <div className="flex border-b border-gray-200 pb-2">
                        <span className="w-32 font-bold text-gray-700">설립일</span>
                        <span className="text-gray-600">{COMPANY_INFO.established}</span>
                    </div>
                    <div className="flex border-b border-gray-200 pb-2">
                        <span className="w-32 font-bold text-gray-700">사업자번호</span>
                        <span className="text-gray-600">{COMPANY_INFO.businessNumber}</span>
                    </div>
                    <div className="flex border-b border-gray-200 pb-2 md:col-span-2">
                        <span className="w-32 font-bold text-gray-700 flex-shrink-0">주소</span>
                        <span className="text-gray-600">{COMPANY_INFO.address}</span>
                    </div>
                    <div className="flex border-b border-gray-200 pb-2">
                        <span className="w-32 font-bold text-gray-700">전화</span>
                        <span className="text-gray-600">{COMPANY_INFO.tel}</span>
                    </div>
                    <div className="flex border-b border-gray-200 pb-2">
                        <span className="w-32 font-bold text-gray-700">팩스</span>
                        <span className="text-gray-600">{COMPANY_INFO.fax}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
