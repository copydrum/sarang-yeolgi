"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";
import { NAV_LINKS, COMPANY_INFO } from "@/constants";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-white shadow-md fixed w-full z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link href="/" className="flex-shrink-0 flex items-center gap-2">
                            {/* Logo placeholder - can be replaced with Image */}
                            <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center text-white font-bold">S</div>
                            <span className="text-xl font-bold text-gray-900 tracking-tight">
                                {COMPANY_INFO.name.split('(')[0].trim()}
                            </span>
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-4 lg:space-x-8">
                        {NAV_LINKS.map((link) => (
                            <div
                                key={link.name}
                                className="relative group h-16 flex items-center"
                            >
                                <Link
                                    href={link.href}
                                    className="text-gray-700 hover:text-primary px-3 py-2 rounded-md text-sm font-medium flex items-center transition-colors"
                                >
                                    {link.name}
                                    {link.subItems && <ChevronDown className="ml-1 h-4 w-4" />}
                                </Link>

                                {link.subItems && (
                                    <div className="absolute left-0 top-16 w-56 bg-white shadow-lg rounded-b-md ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-left">
                                        <div className="py-2">
                                            {link.subItems.map((sub) => (
                                                <Link
                                                    key={sub.name}
                                                    href={sub.href}
                                                    className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary"
                                                >
                                                    {sub.name}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Mobile menu button */}
                    <div className="flex items-center md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-primary hover:bg-gray-100 focus:outline-none"
                        >
                            <span className="sr-only">Open main menu</span>
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-t border-gray-200 max-h-[calc(100vh-4rem)] overflow-y-auto">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {NAV_LINKS.map((link) => (
                            <div key={link.name} className="border-b border-gray-100 last:border-0 pb-2 mb-2 last:pb-0 last:mb-0">
                                <Link
                                    href={link.href}
                                    className="block px-3 py-2 rounded-md text-base font-bold text-gray-900 hover:text-primary hover:bg-gray-50"
                                    onClick={() => !link.subItems && setIsOpen(false)}
                                >
                                    {link.name}
                                </Link>
                                {link.subItems && (
                                    <div className="pl-4 space-y-1 mt-1">
                                        {link.subItems.map((sub) => (
                                            <Link
                                                key={sub.name}
                                                href={sub.href}
                                                className="block px-3 py-2 rounded-md text-sm font-medium text-gray-600 hover:text-primary hover:bg-gray-50"
                                                onClick={() => setIsOpen(false)}
                                            >
                                                {sub.name}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
}
