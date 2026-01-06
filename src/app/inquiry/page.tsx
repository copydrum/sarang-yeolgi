"use client";

import { useState } from "react";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { Upload, Send, CheckCircle } from "lucide-react";

export default function InquiryPage() {
    const [formData, setFormData] = useState({
        companyName: "",
        contactPerson: "",
        phone: "",
        email: "",
        content: "",
    });
    const [file, setFile] = useState<File | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            // Note: File upload requires Firebase Storage configuration and implementation.
            // For this MVP, we are only storing the file name in Firestore.

            await addDoc(collection(db, "inquiries"), {
                ...formData,
                fileName: file ? file.name : null,
                createdAt: serverTimestamp(),
                status: "pending", // 접수 대기
            });

            setIsSuccess(true);
            setFormData({
                companyName: "",
                contactPerson: "",
                phone: "",
                email: "",
                content: "",
            });
            setFile(null);
        } catch (error) {
            console.error("Error submitting inquiry:", error);
            alert("문의 접수 중 오류가 발생했습니다. 다시 시도해주세요. (Firebase 설정이 필요할 수 있습니다)");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isSuccess) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center px-4">
                <div className="text-center max-w-lg w-full bg-white p-10 rounded-2xl shadow-xl animate-fade-in-up">
                    <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
                    <h2 className="text-3xl font-bold mb-4 text-gray-900">문의가 접수되었습니다!</h2>
                    <p className="text-gray-600 mb-8">
                        담당자가 확인 후 빠른 시일 내에 연락드리겠습니다.<br />
                        감사합니다.
                    </p>
                    <button
                        onClick={() => setIsSuccess(false)}
                        className="bg-primary text-white font-bold py-3 px-8 rounded-full hover:bg-red-700 transition-colors shadow-md hover:shadow-lg"
                    >
                        추가 문의하기
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center mb-12 animate-fade-in-up">
                <h1 className="text-4xl font-bold mb-4 text-gray-900">견적 문의</h1>
                <p className="text-gray-600">
                    원하시는 제품이나 시공에 대해 문의해주세요.<br />
                    상세하게 작성해주시면 더욱 정확한 상담이 가능합니다.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="bg-white p-8 md:p-10 rounded-2xl shadow-lg border border-gray-100 animate-fade-in-up delay-100">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                        <label htmlFor="companyName" className="block text-sm font-medium text-gray-700 mb-2">회사명 / 상호</label>
                        <input
                            type="text"
                            id="companyName"
                            name="companyName"
                            required
                            value={formData.companyName}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                            placeholder="(주)사랑열기"
                        />
                    </div>
                    <div>
                        <label htmlFor="contactPerson" className="block text-sm font-medium text-gray-700 mb-2">담당자명</label>
                        <input
                            type="text"
                            id="contactPerson"
                            name="contactPerson"
                            required
                            value={formData.contactPerson}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                            placeholder="홍길동"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">연락처</label>
                        <input
                            type="tel"
                            id="phone"
                            name="phone"
                            required
                            value={formData.phone}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                            placeholder="010-1234-5678"
                        />
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">이메일</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                            placeholder="example@email.com"
                        />
                    </div>
                </div>

                <div className="mb-6">
                    <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-2">문의내용</label>
                    <textarea
                        id="content"
                        name="content"
                        required
                        rows={6}
                        value={formData.content}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all resize-none"
                        placeholder="문의하실 내용을 상세히 적어주세요."
                    ></textarea>
                </div>

                <div className="mb-8">
                    <label className="block text-sm font-medium text-gray-700 mb-2">첨부파일 (선택)</label>
                    <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg hover:border-primary transition-colors cursor-pointer relative group">
                        <input
                            type="file"
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                            onChange={handleFileChange}
                        />
                        <div className="space-y-1 text-center">
                            <Upload className="mx-auto h-12 w-12 text-gray-400 group-hover:text-primary transition-colors" />
                            <div className="flex text-sm text-gray-600 justify-center">
                                <span className="relative bg-white rounded-md font-medium text-primary hover:text-red-700">
                                    <span>파일 업로드</span>
                                </span>
                                <p className="pl-1">또는 드래그 앤 드롭</p>
                            </div>
                            <p className="text-xs text-gray-500">
                                {file ? file.name : "PNG, JPG, PDF up to 10MB"}
                            </p>
                        </div>
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex justify-center items-center gap-2 bg-primary text-white font-bold py-4 px-8 rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
                >
                    {isSubmitting ? "접수 중..." : (
                        <>
                            문의하기 <Send className="w-5 h-5" />
                        </>
                    )}
                </button>
            </form>
        </div>
    );
}
