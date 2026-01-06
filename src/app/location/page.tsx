import { COMPANY_INFO } from "@/constants";
import { MapPin, Navigation, Phone, Printer, Mail } from "lucide-react";

export default function LocationPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center mb-12 animate-fade-in-up">
                <h1 className="text-4xl font-bold mb-4 text-gray-900">오시는 길</h1>
                <p className="text-gray-600">사랑열기 본사 및 공장 위치를 안내해드립니다.</p>
            </div>

            <div className="bg-white p-2 rounded-xl shadow-lg border border-gray-100 mb-8 animate-fade-in-up delay-100">
                {/* Google Map Embed Placeholder - Replace src with actual embed link for the address */}
                <div className="aspect-video w-full h-[400px] bg-gray-200 rounded-lg overflow-hidden relative">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3213.264789868764!2d127.4336003762635!3d36.42938897235535!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzY!5e0!3m2!1sko!2skr!4v1700000000000!5m2!1sko!2skr"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="사랑열기 위치"
                        className="absolute inset-0"
                    ></iframe>
                    {/* Note: The coordinates in the iframe are approximate. Please update with exact embed code from Google Maps. */}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fade-in-up delay-200">
                <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-gray-900">
                        <MapPin className="text-primary w-6 h-6" /> 주소 및 연락처
                    </h3>
                    <div className="space-y-4 text-gray-600">
                        <div className="flex items-start gap-3">
                            <MapPin className="w-5 h-5 text-gray-400 mt-1 flex-shrink-0" />
                            <div>
                                <span className="font-bold text-gray-900 block mb-1">주소</span>
                                {COMPANY_INFO.address}
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <Phone className="w-5 h-5 text-gray-400 mt-1 flex-shrink-0" />
                            <div>
                                <span className="font-bold text-gray-900 block mb-1">전화</span>
                                {COMPANY_INFO.tel} / {COMPANY_INFO.mobile}
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <Printer className="w-5 h-5 text-gray-400 mt-1 flex-shrink-0" />
                            <div>
                                <span className="font-bold text-gray-900 block mb-1">팩스</span>
                                {COMPANY_INFO.fax}
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <Mail className="w-5 h-5 text-gray-400 mt-1 flex-shrink-0" />
                            <div>
                                <span className="font-bold text-gray-900 block mb-1">이메일</span>
                                {COMPANY_INFO.email}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-gray-900">
                        <Navigation className="text-primary w-6 h-6" /> 길찾기 바로가기
                    </h3>
                    <p className="text-gray-600 mb-6 text-sm">
                        아래 버튼을 클릭하시면 해당 지도 앱으로 연결되어<br />
                        빠르고 편리하게 길안내를 받으실 수 있습니다.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <a
                            href={`https://map.naver.com/v5/search/${encodeURIComponent(COMPANY_INFO.address)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex flex-col items-center justify-center p-4 bg-[#03C75A] text-white rounded-xl hover:opacity-90 transition-all transform hover:-translate-y-1 shadow-md"
                        >
                            <span className="font-bold">네이버 지도</span>
                        </a>
                        <a
                            href={`https://map.kakao.com/link/search/${encodeURIComponent(COMPANY_INFO.address)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex flex-col items-center justify-center p-4 bg-[#FEE500] text-black rounded-xl hover:opacity-90 transition-all transform hover:-translate-y-1 shadow-md"
                        >
                            <span className="font-bold">카카오맵</span>
                        </a>
                        <a
                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(COMPANY_INFO.address)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex flex-col items-center justify-center p-4 bg-gray-100 text-gray-800 border border-gray-200 rounded-xl hover:bg-gray-200 transition-all transform hover:-translate-y-1 shadow-md"
                        >
                            <span className="font-bold">구글 지도</span>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
