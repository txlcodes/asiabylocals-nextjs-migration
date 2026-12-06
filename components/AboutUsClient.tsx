'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Globe, Heart, Users, Code, Award, ShieldCheck, XCircle, CheckCircle } from 'lucide-react';
import StaticPageHeader from './StaticPageHeader';

type Certificate = { id: string; title: string; issuer: string; detail?: string; src: string; alt: string };

// Only add a certificate here once its image file exists in /public/certificates/ (or /public).
// A missing file would show a broken image, which looks worse than showing fewer certificates.
const CERTIFICATES: Certificate[] = [
    {
        id: 'gttaa',
        title: 'GTTAA Active Membership',
        issuer: 'Global Tourism Travel Agents Association of India',
        detail: 'Membership no. GTTAA/26-27/321, valid up to 31 March 2027',
        src: '/gttaa-certificate.jpg',
        alt: 'GTTAA Certificate of Membership - AsiaByLocals - Global Tourism Travel Agents Association of India - Active Member - Valid until 2027',
    },
];

const ABOUT_FAQS = [
    {
        q: 'Does AsiaByLocals reply to questions before I book?',
        a: 'Yes. A real person answers every question on WhatsApp (+91 84495 38716) or email (info@asiabylocals.com) before you pay anything — no chatbot, no automated ticket queue. You can ask about a specific date, group size, pickup point, or any custom request, and get a direct answer from our team before committing to a booking.',
    },
    {
        q: 'Is AsiaByLocals legit?',
        a: 'Yes. AsiaByLocals is operated by TajTourGuide, founded by Mohd Shahnawaz Khan, a Senior Tour Guide officially licensed by the Ministry of Tourism, Government of India, with 18+ years of experience. We are an active member of GTTAA (Global Tourism Travel Agents Association of India) and ETAA, registered under GSTIN 09BPLPK5079QIZU, with offices in Agra, India and Dubai, UAE.',
    },
    {
        q: 'What happens if I message before booking and never hear back?',
        a: 'That should not happen — but if it does, treat it as a red flag for any tour operator, including us. We reply to pre-booking questions the same day, usually within a few hours, because a guide who goes quiet before you have paid is far more likely to go quiet after.',
    },
    {
        q: 'Can I ask a question on WhatsApp before I pay?',
        a: 'Yes, that is the preferred way to reach us. Message +91 84495 38716 on WhatsApp with your date, city, and question, and a human team member will confirm availability, suggest alternatives if needed, and answer any specific requests before you book.',
    },
];

const aboutFaqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: ABOUT_FAQS.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
};

export default function AboutUsClient() {
    const [openCert, setOpenCert] = React.useState<Certificate | null>(null);

    return (
        <div className="min-h-screen bg-white">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutFaqSchema) }}
            />
            <StaticPageHeader />
            <div className="max-w-3xl mx-auto px-6 py-16">
                <div className="text-center mb-16">
                    <div className="flex items-center justify-center mb-6">
                        <div className="w-16 h-16 bg-[#10B981]/10 rounded-full flex items-center justify-center">
                            <Globe className="text-[#10B981]" size={32} />
                        </div>
                    </div>
                    <h1 className="text-4xl font-black text-[#001A33] mb-3">About AsiaByLocals</h1>
                </div>

                <section className="mb-16">
                    <div className="bg-[#001A33] rounded-xl p-8 text-white">
                        <div className="flex items-center gap-3 mb-4">
                            <Heart className="text-[#10B981]" size={24} />
                            <h2 className="text-2xl font-black">Our Mission</h2>
                        </div>
                        <p className="text-lg font-semibold text-gray-100 leading-relaxed">To provide excellent experiences and local guides all over Asia.</p>
                        <p className="text-base font-semibold text-gray-200 leading-relaxed mt-4">We curate bespoke travel experiences across Asia, designed for discerning travelers who value comfort, culture, and genuine human connection. Our purpose is to offer premium, private, and culturally immersive tours, hosted by the finest local guides and storytellers.</p>
                    </div>
                </section>

                <section className="mb-16">
                    <h2 className="text-2xl font-black text-[#001A33] mb-6">Founder</h2>
                    <div className="space-y-4">
                        <h3 className="text-xl font-black text-[#001A33]">Mr. Mohd Shahnawaz Khan</h3>
                        <p className="text-gray-700 font-semibold leading-relaxed">A Senior Tour Guide officially approved by the Ministry of Tourism, Government of India. With over 18 years of professional excellence, he ensures every journey is guided by carefully selected, highly qualified local experts.</p>
                        <div className="flex flex-wrap gap-4 mt-4">
                            <span className="px-4 py-2 bg-gray-100 rounded-lg text-sm font-semibold text-gray-700">Licensed by Govt. of India</span>
                            <span className="px-4 py-2 bg-gray-100 rounded-lg text-sm font-semibold text-gray-700">PGDHTM</span>
                            <span className="px-4 py-2 bg-gray-100 rounded-lg text-sm font-semibold text-gray-700">Tourism Management</span>
                            <span className="px-4 py-2 bg-gray-100 rounded-lg text-sm font-semibold text-gray-700">18+ Years Experience</span>
                            <span className="px-4 py-2 bg-gray-100 rounded-lg text-sm font-semibold text-gray-700">Diamond Category IITG</span>
                            <span className="px-4 py-2 bg-gray-100 rounded-lg text-sm font-semibold text-gray-700">PAN India Validity</span>
                        </div>
                    </div>
                </section>

                <section className="mb-16">
                    <div className="text-center mb-8">
                        <p className="text-xs font-black tracking-[0.2em] text-[#10B981] uppercase mb-2">Verified credentials</p>
                        <h2 className="text-2xl md:text-3xl font-black text-[#001A33]">Certifications & Memberships</h2>
                        <p className="text-gray-600 font-semibold mt-2 max-w-2xl mx-auto">Registered, licensed and recognised. Tap any certificate to view it in full size.</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {CERTIFICATES.map((c) => (
                            <button
                                key={c.id}
                                type="button"
                                onClick={() => setOpenCert(c)}
                                className="group text-left rounded-2xl p-[2px] bg-gradient-to-br from-[#D4AF37] via-[#F3E2A9] to-[#B8892B] shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                                aria-label={`View certificate: ${c.title}`}
                            >
                                <div className="bg-white rounded-[14px] overflow-hidden h-full flex flex-col">
                                    <div className="bg-gray-50 p-3">
                                        <Image
                                            src={c.src}
                                            alt={c.alt}
                                            width={600}
                                            height={420}
                                            className="w-full h-56 object-contain"
                                        />
                                    </div>
                                    <div className="p-4 flex-1 flex flex-col gap-1">
                                        <span className="inline-flex items-center gap-1 self-start text-[11px] font-black text-[#059669] bg-[#10B981]/10 px-2 py-1 rounded-full">
                                            <CheckCircle className="w-3.5 h-3.5" /> Verified
                                        </span>
                                        <p className="font-black text-[#001A33] leading-snug mt-1">{c.title}</p>
                                        <p className="text-sm font-semibold text-gray-600">{c.issuer}</p>
                                        {c.detail && <p className="text-xs font-semibold text-gray-500 mt-auto pt-2">{c.detail}</p>}
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>
                    {openCert && (
                        <div
                            className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4"
                            role="dialog"
                            aria-modal="true"
                            aria-label={openCert.title}
                            onClick={() => setOpenCert(null)}
                        >
                            <div className="relative max-w-3xl w-full" onClick={(e) => e.stopPropagation()}>
                                <button
                                    type="button"
                                    onClick={() => setOpenCert(null)}
                                    className="absolute -top-3 -right-3 z-10 bg-white rounded-full shadow-lg p-1"
                                    aria-label="Close"
                                >
                                    <XCircle className="w-7 h-7 text-[#001A33]" />
                                </button>
                                <Image
                                    src={openCert.src}
                                    alt={openCert.alt}
                                    width={1400}
                                    height={1000}
                                    className="w-full h-auto max-h-[85vh] object-contain rounded-xl bg-white"
                                />
                                <p className="text-center text-white font-bold mt-3">{openCert.title}</p>
                            </div>
                        </div>
                    )}
                    <div className="flex flex-wrap gap-3 mt-8 justify-center">
                        <span className="px-4 py-2 bg-[#10B981]/10 rounded-lg text-sm font-black text-[#10B981] border border-[#10B981]/20">GTTAA Certified</span>
                        <span className="px-4 py-2 bg-[#10B981]/10 rounded-lg text-sm font-black text-[#10B981] border border-[#10B981]/20">ETAA Member</span>
                        <span className="px-4 py-2 bg-[#10B981]/10 rounded-lg text-sm font-black text-[#10B981] border border-[#10B981]/20">Govt. of India Approved</span>
                    </div>
                </section>

                <section className="mb-16">
                    <div className="bg-gradient-to-br from-[#10B981]/5 to-[#059669]/10 rounded-xl p-8 border border-[#10B981]/20">
                        <h2 className="text-2xl font-black text-[#001A33] mb-6 text-center">Book With Confidence</h2>
                        <div className="grid md:grid-cols-3 gap-6">
                            <div className="text-center">
                                <div className="w-14 h-14 bg-[#10B981]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                                    <XCircle className="text-[#10B981]" size={28} />
                                </div>
                                <h3 className="font-black text-[#001A33] mb-2">Free Cancellation</h3>
                                <p className="text-gray-600 font-semibold text-sm">Cancel up to 24 hours before your tour for a full refund. No questions asked.</p>
                            </div>
                            <div className="text-center">
                                <div className="w-14 h-14 bg-[#10B981]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                                    <ShieldCheck className="text-[#10B981]" size={28} />
                                </div>
                                <h3 className="font-black text-[#001A33] mb-2">Trusted & Verified</h3>
                                <p className="text-gray-600 font-semibold text-sm">All our guides are government-licensed and personally vetted. Your safety is our priority.</p>
                            </div>
                            <div className="text-center">
                                <div className="w-14 h-14 bg-[#10B981]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                                    <CheckCircle className="text-[#10B981]" size={28} />
                                </div>
                                <h3 className="font-black text-[#001A33] mb-2">Secure Payments</h3>
                                <p className="text-gray-600 font-semibold text-sm">100% secure checkout with encrypted transactions. Pay with confidence.</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="mb-16">
                    <div className="bg-gradient-to-r from-[#10B981] to-[#059669] rounded-xl p-8 text-white">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                            <div><div className="text-3xl font-black mb-1">18+</div><div className="text-sm font-semibold text-gray-100">Years</div></div>
                            <div><div className="text-3xl font-black mb-1">50+</div><div className="text-sm font-semibold text-gray-100">Employees</div></div>
                            <div><div className="text-3xl font-black mb-1">200+</div><div className="text-sm font-semibold text-gray-100">Cities</div></div>
                            <div><div className="text-3xl font-black mb-1">1000+</div><div className="text-sm font-semibold text-gray-100">Experiences</div></div>
                        </div>
                    </div>
                </section>

                <section className="mb-16">
                    <h2 className="text-2xl font-black text-[#001A33] mb-6">Our Team</h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-gray-50 rounded-lg p-6">
                            <div className="flex items-center gap-3 mb-3"><Users className="text-[#10B981]" size={24} /><h3 className="text-lg font-black text-[#001A33]">50+ Employees</h3></div>
                            <p className="text-gray-700 font-semibold text-sm">Tour guides, customer service, operations, and support staff dedicated to exceptional travel experiences.</p>
                        </div>
                        <div className="bg-gray-50 rounded-lg p-6">
                            <div className="flex items-center gap-3 mb-3"><Code className="text-[#10B981]" size={24} /><h3 className="text-lg font-black text-[#001A33]">IT Engineers</h3></div>
                            <p className="text-gray-700 font-semibold text-sm">In-house team enhancing our platform with seamless booking, secure transactions, and innovative features.</p>
                        </div>
                    </div>
                </section>

                <section className="mb-16">
                    <h2 className="text-2xl font-black text-[#001A33] mb-6">Why Choose Us</h2>
                    <div className="space-y-4">
                        <div className="flex items-start gap-4"><Award className="text-[#10B981] flex-shrink-0 mt-1" size={20} /><div><h3 className="font-black text-[#001A33] mb-1">Government Approved Guides</h3><p className="text-gray-700 font-semibold text-sm">All guides licensed by respective tourism ministries across Asia.</p></div></div>
                        <div className="flex items-start gap-4"><Heart className="text-[#10B981] flex-shrink-0 mt-1" size={20} /><div><h3 className="font-black text-[#001A33] mb-1">Premium Private Tours</h3><p className="text-gray-700 font-semibold text-sm">Culturally immersive experiences with personalized attention.</p></div></div>
                        <div className="flex items-start gap-4"><Award className="text-[#10B981] flex-shrink-0 mt-1" size={20} /><div><h3 className="font-black text-[#001A33] mb-1">Trusted by Leading Hotels</h3><p className="text-gray-700 font-semibold text-sm">Patronized by 5-star hotels, embassies, and travel operators.</p></div></div>
                    </div>
                </section>

                <section className="mb-16">
                    <h2 className="text-2xl font-black text-[#001A33] mb-6">Questions Before You Book</h2>
                    <div className="space-y-4">
                        {ABOUT_FAQS.map((f) => (
                            <div key={f.q} className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                                <h3 className="font-black text-[#001A33] mb-2">{f.q}</h3>
                                <p className="text-gray-700 font-semibold text-sm leading-relaxed">{f.a}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="mb-16">
                    <div className="bg-gray-50 rounded-xl p-6 border-2 border-gray-200">
                        <h2 className="text-xl font-black text-[#001A33] mb-6 text-center">Contact Us</h2>
                        <div className="text-center mb-6">
                            <div><span className="text-3xl font-black text-[#10B981]">AsiaByLocals</span></div>
                            <div className="mt-2"><span className="text-base font-semibold text-[#001A33]">a unit of TajTourGuide&trade;</span></div>
                            <div className="mt-2"><span className="text-sm font-semibold text-[#001A33]">GSTIN : 09BPLPK5079QIZU</span></div>
                        </div>
                        <div className="space-y-4">
                            <div className="text-center">
                                <p className="text-gray-700 font-black mb-2">Registered Office:</p>
                                <p className="text-gray-600 font-semibold">118 Rani Bagh Indirapuram<br />Agra 282001<br />Uttar Pradesh, India</p>
                                <p className="text-gray-600 font-semibold mt-3">Contact: +919897873562, +918938842594<br />Email: info@asiabylocals.com, tajtourguide@gmail.com</p>
                            </div>
                            <div className="text-center pt-4 border-t border-gray-300">
                                <p className="text-gray-700 font-semibold mb-2">Branch Office:</p>
                                <p className="text-gray-600 font-semibold">JBC 3 Building, Cluster Y, JLT Dubai</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section>
                    <div className="bg-[#001A33] rounded-xl p-8 text-white text-center">
                        <h2 className="text-2xl font-black mb-4">Join Our Community</h2>
                        <p className="text-gray-200 font-semibold mb-6">Whether you&apos;re a traveler or a guide, we&apos;d love to have you join AsiaByLocals.</p>
                        <div className="flex gap-4 justify-center">
                            <Link href="/supplier" className="bg-[#10B981] hover:bg-[#059669] text-white font-black px-6 py-2 rounded-lg transition-colors">Become a Guide</Link>
                            <Link href="/" className="bg-white/10 hover:bg-white/20 text-white font-black px-6 py-2 rounded-lg border border-white/20 transition-colors">Explore Tours</Link>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}
