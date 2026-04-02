"use client";

import Link from "next/link";
import { User, MapPin, Phone, MessageSquare } from "lucide-react";
import UserLayout from "@/components/user/UserLayout";



const WHATSAPP_NUMBER = "9363859005"; // without + or spaces
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
const MAPS_DIRECTIONS_URL =
    "https://maps.google.com/?q=Sai+Ram+Homeopathy+Clinic+Salem+Tamil+Nadu";

const ContactUs = () => {
    return (
        <UserLayout>
            <div className="w-full">

                {/* ── Green Header Banner ── */}
                <div className="w-full bg-green-700 px-4 pb-16 pt-10 text-center md:px-8">
                    {/* Breadcrumb */}
                    <p className="mb-3 text-xs text-green-300">
                        <Link href="/" className="hover:underline">Home</Link>
                        <span className="mx-1">›</span>
                        <span className="text-white">Contact Us</span>
                    </p>
                    <h1 className="text-4xl font-extrabold uppercase tracking-widest text-white md:text-5xl">
                        Contact Us
                    </h1>
                    <div className="mx-auto mt-4 h-1 w-12 rounded-full bg-orange-500" />
                </div>

                {/* ── Clinic Info Card (overlapping banner) ── */}
                <div className="relative z-10 mx-auto -mt-8 max-w-4xl px-4 md:px-8">
                    <div className="overflow-hidden rounded-2xl bg-white shadow-lg">
                        <div className="grid grid-cols-1 divide-y divide-gray-100 md:grid-cols-2 md:divide-x md:divide-y-0">

                            {/* Left: Clinic Details */}
                            <div className="p-7">
                                {/* Badge */}
                                <span className="inline-block rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-semibold text-gray-600">
                                    Clinic Headquarters
                                </span>

                                <h2 className="mt-4 text-xl font-extrabold text-gray-900">
                                    Sai Ram Homeopathy Clinic
                                </h2>
                                <p className="mt-0.5 text-sm font-semibold text-green-700">
                                    Unit of Ayush Wellness Center
                                </p>

                                <div className="mt-6 space-y-4">
                                    {/* Doctor */}
                                    <div className="flex items-start gap-3">
                                        <div className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-gray-50">
                                            <User className="h-4 w-4 text-gray-500" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-400">Chief Consultant</p>
                                            <p className="text-sm font-bold text-gray-800">
                                                Dr. Anbarasi{" "}
                                                <span className="font-normal text-gray-500">(BHMS., MD.(AM))</span>
                                            </p>
                                        </div>
                                    </div>

                                    {/* Address */}
                                    <div className="flex items-start gap-3">
                                        <div className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-gray-50">
                                            <MapPin className="h-4 w-4 text-gray-500" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-400">Address</p>
                                            <p className="text-sm leading-relaxed text-gray-700">
                                                No.89, 5/78, Ground Floor, Plot-1,<br />
                                                Near ANS Dhivyam Jewellery, Swarnapuri Annex,<br />
                                                Omalur Main Road, Salem-636 004
                                            </p>
                                            <a
                                                href={MAPS_DIRECTIONS_URL}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-green-700 hover:underline"
                                            >
                                                Get Directions ↗
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Right: Contact Options */}
                            <div className="space-y-5 p-7">

                                {/* Call Us */}
                                <div className="rounded-xl border border-gray-100 bg-gray-50 p-5">
                                    <div className="mb-3 flex items-center gap-2">
                                        <Phone className="h-4 w-4 text-orange-500" />
                                        <p className="text-sm font-bold text-gray-800">Call Us</p>
                                    </div>
                                    <div className="space-y-1.5">
                                        <a
                                            href="tel:9363859005"
                                            className="block text-base font-semibold text-gray-700 transition-colors hover:text-green-700"
                                        >
                                            93638 59005
                                        </a>
                                        <a
                                            href="tel:9940539069"
                                            className="block text-base font-semibold text-gray-700 transition-colors hover:text-green-700"
                                        >
                                            99405 39069
                                        </a>
                                    </div>
                                </div>

                                {/* WhatsApp */}
                                <div className="rounded-xl border border-gray-100 bg-gray-50 p-5">
                                    <div className="mb-3 flex items-center gap-2">
                                        <MessageSquare className="h-4 w-4 text-green-600" />
                                        <p className="text-sm font-bold text-gray-800">WhatsApp</p>
                                    </div>
                                    <a
                                        href={WHATSAPP_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 rounded-lg bg-green-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-green-700 active:scale-95"
                                    >
                                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                                            <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.121 1.534 5.848L0 24l6.335-1.502A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.808 9.808 0 01-5.044-1.394l-.361-.214-3.762.892.944-3.663-.235-.375A9.797 9.797 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z" />
                                        </svg>
                                        93638 59005
                                    </a>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>

                {/* ── Map Section ── */}
                <div className="mx-auto max-w-4xl px-4 py-14 md:px-8">
                    <div className="mb-6 text-center">
                        <h2 className="text-xl font-extrabold text-gray-900 md:text-2xl">Find Us on Map</h2>
                        <p className="mt-1 text-sm text-gray-500">Visit our clinic in the heart of Salem city</p>
                    </div>

                    <div className="overflow-hidden rounded-2xl shadow-md">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d18966.250470500017!2d78.11015418715822!3d11.679496199999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3babf07a9b5129db%3A0x107c7b1607cbfb9c!2sSri%20Sairam%20Homeopathc%20Clinic!5e1!3m2!1sen!2sin!4v1773146280070!5m2!1sen!2sin"
                            className="w-full"
                            height="450"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </div>
                </div>

            </div>
        </UserLayout>
    );
};

export default ContactUs;