"use client";

import { useEffect, useState } from "react";
import { auth, db } from "@/lib/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { useRouter } from "next/navigation";
import { collection, query, orderBy, onSnapshot, doc, updateDoc } from "firebase/firestore";
import { ADMIN_EMAILS } from "@/constants/admin";
import { LogOut, CheckCircle, Clock, FileText } from "lucide-react";

export default function AdminDashboard() {
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [inquiries, setInquiries] = useState<any[]>([]);
    const router = useRouter();

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                if (ADMIN_EMAILS.includes(user.email || "")) {
                    setUser(user);
                    // Fetch inquiries
                    const q = query(collection(db, "inquiries"), orderBy("createdAt", "desc"));
                    const unsubInquiries = onSnapshot(q, (snapshot) => {
                        setInquiries(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
                    });
                    return () => unsubInquiries();
                } else {
                    alert("접근 권한이 없습니다.");
                    signOut(auth);
                    router.push("/admin/login");
                }
            } else {
                router.push("/admin/login");
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, [router]);

    const handleStatusChange = async (id: string, currentStatus: string) => {
        const newStatus = currentStatus === "pending" ? "completed" : "pending";
        await updateDoc(doc(db, "inquiries", id), { status: newStatus });
    };

    const handleLogout = async () => {
        await signOut(auth);
        router.push("/admin/login");
    };

    if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    if (!user) return null;

    return (
        <div className="min-h-screen bg-gray-50">
            <nav className="bg-white shadow-sm sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center">
                            <h1 className="text-xl font-bold text-gray-900">사랑열기 관리자</h1>
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="text-sm text-gray-500 hidden sm:block">{user.email}</span>
                            <button
                                onClick={handleLogout}
                                className="text-gray-500 hover:text-red-600 p-2 rounded-full hover:bg-gray-100 transition-colors"
                                title="로그아웃"
                            >
                                <LogOut className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="bg-white shadow-lg rounded-xl overflow-hidden border border-gray-100">
                    <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                        <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                            <FileText className="w-5 h-5 text-primary" />
                            견적 문의 목록
                        </h2>
                        <span className="text-sm text-gray-500">총 {inquiries.length}건</span>
                    </div>
                    <ul className="divide-y divide-gray-100">
                        {inquiries.map((inquiry) => (
                            <li key={inquiry.id} className="p-6 hover:bg-gray-50 transition-colors">
                                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                                    <div className="flex-1 min-w-0">
                                        <div className="flex flex-wrap items-center gap-2 mb-2">
                                            <span className={`px-2.5 py-0.5 inline-flex text-xs font-bold rounded-full ${inquiry.status === "completed" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                                                }`}>
                                                {inquiry.status === "completed" ? "상담완료" : "접수대기"}
                                            </span>
                                            <h3 className="text-base font-bold text-gray-900">{inquiry.companyName}</h3>
                                            <span className="text-sm text-gray-500">({inquiry.contactPerson})</span>
                                        </div>

                                        <div className="mt-2 bg-gray-50 p-3 rounded-lg border border-gray-100">
                                            <p className="text-sm text-gray-700 whitespace-pre-wrap">{inquiry.content}</p>
                                            {inquiry.fileName && (
                                                <div className="mt-2 text-xs text-blue-600 flex items-center gap-1">
                                                    <FileText className="w-3 h-3" /> 첨부파일: {inquiry.fileName}
                                                </div>
                                            )}
                                        </div>

                                        <div className="mt-3 flex flex-wrap items-center text-xs text-gray-500 gap-x-4 gap-y-1">
                                            <span className="font-medium text-gray-700">{inquiry.phone}</span>
                                            <span>{inquiry.email}</span>
                                            <span className="text-gray-400">
                                                {inquiry.createdAt?.toDate ? inquiry.createdAt.toDate().toLocaleString() : "날짜 없음"}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex-shrink-0 flex sm:flex-col gap-2">
                                        <button
                                            onClick={() => handleStatusChange(inquiry.id, inquiry.status)}
                                            className={`flex items-center justify-center px-3 py-2 rounded-lg text-sm font-medium transition-colors ${inquiry.status === "completed"
                                                    ? "bg-yellow-50 text-yellow-700 hover:bg-yellow-100 border border-yellow-200"
                                                    : "bg-green-50 text-green-700 hover:bg-green-100 border border-green-200"
                                                }`}
                                        >
                                            {inquiry.status === "completed" ? (
                                                <>
                                                    <Clock className="w-4 h-4 mr-1.5" /> 대기로 변경
                                                </>
                                            ) : (
                                                <>
                                                    <CheckCircle className="w-4 h-4 mr-1.5" /> 완료 처리
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </div>
                            </li>
                        ))}
                        {inquiries.length === 0 && (
                            <li className="p-12 text-center text-gray-500 flex flex-col items-center">
                                <FileText className="w-12 h-12 text-gray-300 mb-3" />
                                <p>아직 등록된 문의가 없습니다.</p>
                            </li>
                        )}
                    </ul>
                </div>
            </main>
        </div>
    );
}
