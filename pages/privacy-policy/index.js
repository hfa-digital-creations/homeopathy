import UserLayout from "@/components/user/UserLayout";
import Link from "next/link";

export default function PrivacyPolicy() {
    return (
        <UserLayout>
            <div className="bg-white">
                <div className="mx-auto max-w-4xl px-4 py-16">

                    <h1 className="mb-6 text-3xl font-bold text-gray-900">
                        Privacy Policy
                    </h1>

                    <p className="mb-6 text-gray-600">
                        At <strong>Sai Ram Homeopathy Clinic</strong>, we respect your privacy
                        and are committed to protecting your personal information. This
                        Privacy Policy explains how we collect, use, and safeguard your
                        information when you visit our website.
                    </p>

                    {/* Information We Collect */}
                    <section className="mb-8">
                        <h2 className="mb-3 text-xl font-semibold text-gray-800">
                            Information We Collect
                        </h2>
                        <p className="text-gray-600">
                            We may collect personal information such as your name, phone number,
                            email address, and any details you provide through contact forms,
                            appointment requests, or consultation inquiries.
                        </p>
                    </section>

                    {/* How We Use Information */}
                    <section className="mb-8">
                        <h2 className="mb-3 text-xl font-semibold text-gray-800">
                            How We Use Your Information
                        </h2>
                        <ul className="list-disc space-y-2 pl-6 text-gray-600">
                            <li>To respond to your inquiries or appointment requests</li>
                            <li>To provide medical consultation or treatment information</li>
                            <li>To improve our website and services</li>
                            <li>To communicate important updates regarding our services</li>
                        </ul>
                    </section>

                    {/* Data Protection */}
                    <section className="mb-8">
                        <h2 className="mb-3 text-xl font-semibold text-gray-800">
                            Data Protection
                        </h2>
                        <p className="text-gray-600">
                            We take appropriate security measures to protect your personal data
                            from unauthorized access, disclosure, or misuse. However, no method
                            of transmission over the internet is completely secure.
                        </p>
                    </section>

                    {/* Third Party Services */}
                    <section className="mb-8">
                        <h2 className="mb-3 text-xl font-semibold text-gray-800">
                            Third-Party Services
                        </h2>
                        <p className="text-gray-600">
                            Our website may contain links to external websites such as Google
                            Maps or social media platforms. We are not responsible for the
                            privacy practices of those third-party websites.
                        </p>
                    </section>

                    {/* Cookies */}
                    <section className="mb-8">
                        <h2 className="mb-3 text-xl font-semibold text-gray-800">
                            Cookies
                        </h2>
                        <p className="text-gray-600">
                            Our website may use cookies to enhance user experience and analyze
                            website traffic. You can choose to disable cookies through your
                            browser settings.
                        </p>
                    </section>

                    {/* Consent */}
                    <section className="mb-8">
                        <h2 className="mb-3 text-xl font-semibold text-gray-800">
                            Your Consent
                        </h2>
                        <p className="text-gray-600">
                            By using our website, you consent to our Privacy Policy and agree to
                            its terms.
                        </p>
                    </section>

                    {/* Contact */}
                    <section>
                        <h2 className="mb-3 text-xl font-semibold text-gray-800">
                            Contact Us
                        </h2>
                        <p className="text-gray-600">
                            If you have any questions regarding this Privacy Policy, please
                            contact us at:
                        </p>

                        <p className="mt-3 text-gray-700">
                            Email:{" "}
                            <a
                                href="mailto:sairamhomeoclinic@gmail.com"
                                className="text-green-700 hover:underline"
                            >
                                sairamhomeoclinic@gmail.com
                            </a>
                        </p>

                        <p className="text-gray-700">
                            Phone:{" "}
                            <a
                                href="tel:+919876543210"
                                className="text-green-700 hover:underline"
                            >
                                +91 98765 43210
                            </a>
                        </p>
                    </section>

                    <p className="mt-10 text-sm text-gray-500">
                        Last Updated: {new Date().getFullYear()}
                    </p>

                    <div className="mt-8">
                        <Link href="/" className="text-green-700 hover:underline">
                            ← Back to Home
                        </Link>
                    </div>

                </div>
            </div>
        </UserLayout>
    );
}