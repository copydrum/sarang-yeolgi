import Link from "next/link";
import { ArrowRight, CheckCircle, Settings, Truck } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center bg-gray-900 text-white overflow-hidden">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 bg-black/60 z-10"></div>
        <div
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1556910103-1c02745a30bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')", // Placeholder image
            backgroundAttachment: "fixed"
          }}
        ></div>

        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight animate-fade-in-up">
            30년의 노하우,<br />
            <span className="text-accent">주방의 혁신</span>을 만듭니다.
          </h1>
          <p className="text-lg md:text-xl mb-8 text-gray-200 animate-fade-in-up delay-100">
            스테인리스 주방기기 설계부터 제작, 시공까지 One-Stop 서비스.<br />
            사랑열기가 최고의 주방 환경을 약속드립니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up delay-200">
            <Link
              href="/inquiry"
              className="bg-primary hover:bg-red-700 text-white font-bold py-3 px-8 rounded-full transition-all transform hover:scale-105 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
            >
              견적 문의하기 <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/products/gas-range"
              className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white font-bold py-3 px-8 rounded-full transition-all flex items-center justify-center hover:bg-white hover:text-gray-900"
            >
              제품 보러가기
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose Us?</h2>
            <p className="text-gray-600">사랑열기만의 특별한 경쟁력을 소개합니다.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <CheckCircle className="w-12 h-12 text-primary" />,
                title: "검증된 기술력",
                desc: "조달청 나라장터 등록, 특허청 등록 등 공인된 기술력으로 신뢰할 수 있는 제품을 만듭니다."
              },
              {
                icon: <Settings className="w-12 h-12 text-primary" />,
                title: "100% 주문 제작",
                desc: "고객의 주방 환경에 딱 맞는 맞춤형 설계와 제작으로 최적의 동선을 제공합니다."
              },
              {
                icon: <Truck className="w-12 h-12 text-primary" />,
                title: "One-Stop 서비스",
                desc: "설계부터 제작, 시공, A/S까지 모든 과정을 직접 관리하여 책임집니다."
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-gray-50 p-8 rounded-xl hover:shadow-lg transition-shadow text-center group border border-gray-100">
                <div className="mb-6 flex justify-center group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Section */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">주요 납품처</h2>
            <p className="text-gray-600">전국 관공서, 학교, 기업체 등 다양한 곳에서 사랑열기와 함께하고 있습니다.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
            {["정부기관/관공서", "연구/의료기관", "기업체/영농법인", "교육기관", "종교시설/요식업"].map((client, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg shadow-sm flex items-center justify-center h-24 font-semibold text-gray-700 hover:text-primary hover:shadow-md transition-all border border-gray-200">
                {client}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Slider Placeholder */}
      <section className="py-20 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <h2 className="text-3xl font-bold text-gray-900 text-center">시공 사례</h2>
        </div>
        {/* Simple Marquee Effect */}
        <div className="relative flex overflow-x-hidden group">
          <div className="py-12 animate-marquee whitespace-nowrap flex gap-8 group-hover:pause">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="w-80 h-60 bg-gray-200 rounded-lg flex-shrink-0 flex items-center justify-center text-gray-400 text-xl font-bold shadow-md">
                시공사례 {i}
              </div>
            ))}
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={`dup-${i}`} className="w-80 h-60 bg-gray-200 rounded-lg flex-shrink-0 flex items-center justify-center text-gray-400 text-xl font-bold shadow-md">
                시공사례 {i}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
