import Link from "next/link";
import { COMPANY_INFO } from "@/constants";
import { Phone, Mail, MapPin, Printer } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-secondary text-white pt-12 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    {/* Company Info */}
                    <div>
                        <h3 className="text-xl font-bold mb-4">{COMPANY_INFO.name}</h3>
                        <p className="text-gray-300 mb-4 text-sm">{COMPANY_INFO.slogan}</p>
                        <div className="space-y-2 text-sm text-gray-300">
                            <p className="flex items-center gap-2">
                                <MapPin className="h-4 w-4" /> {COMPANY_INFO.address}
                            </p>
                            <p className="flex items-center gap-2">
                                <Phone className="h-4 w-4" /> {COMPANY_INFO.tel} / {COMPANY_INFO.mobile}
                            </p>
                            <p className="flex items-center gap-2">
                                <Printer className="h-4 w-4" /> {COMPANY_INFO.fax}
                            </p>
                            <p className="flex items-center gap-2">
                                <Mail className="h-4 w-4" /> {COMPANY_INFO.email}
                            </p>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-accent">Quick Links</h3>
                        <ul className="space-y-2 text-sm text-gray-300">
                            <li><Link href="/about" className="hover:text-white transition-colors">회사소개</Link></li>
                            <li><Link href="/products/gas-range" className="hover:text-white transition-colors">가스렌지</Link></li>
                            <li><Link href="/products/stainless" className="hover:text-white transition-colors">스텐제품</Link></li>
                            <li><Link href="/inquiry" className="hover:text-white transition-colors">견적문의</Link></li>
                        </ul>
                    </div>

                    {/* Business Info */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-accent">Business Info</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                            <p>대표자: {COMPANY_INFO.ceo}</p>
                            <p>사업자등록번호: {COMPANY_INFO.businessNumber}</p>
                            <p>설립일: {COMPANY_INFO.established}</p>
                            <p className="mt-4 text-xs text-gray-400">
                                조달청 나라장터 등록업체<br />
                                직접생산업체 증명<br />
                                특허청 등록
                            </p>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-700 pt-8 text-center text-sm text-gray-400">
                    <p>&copy; {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
