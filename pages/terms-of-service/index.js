import UserLayout from "@/components/user/UserLayout";
import Link from "next/link";

export default function TermsOfService() {
    return (
        <UserLayout>
            <div className="bg-white">
                <div className="mx-auto max-w-4xl px-4 py-16">

                    <h1 className="mb-6 text-3xl font-bold text-gray-900">
                        Terms of Service
                    </h1>

                    <p className="mb-6 text-gray-600">
                        Welcome to <strong>Sai Ram Homeopathy Clinic</strong>. By accessing or
                        using our website, you agree to comply with and be bound by the
                        following Terms of Service. Please read these terms carefully before
                        using our website.
                    </p>

                    {/* Use of Website */}
                    <section className="mb-8">
                        <h2 className="mb-3 text-xl font-semibold text-gray-800">
                            Use of Our Website
                        </h2>
                        <p className="text-gray-600">
                            The content provided on this website is for informational purposes
                            only. It should not be considered a substitute for professional
                            medical advice, diagnosis, or treatment. Always consult a qualified
                            healthcare professional for medical concerns.
                        </p>
                    </section>

                    {/* Medical Disclaimer */}
                    <section className="mb-8">
                        <h2 className="mb-3 text-xl font-semibold text-gray-800">
                            Medical Disclaimer
                        </h2>
                        <p className="text-gray-600">
                            The information shared on this website about homeopathy treatments
                            and health conditions is intended to educate visitors. It should not
                            replace professional consultation with a certified homeopathy
                            practitioner or medical professional.
                        </p>
                    </section>

                    {/* Appointments */}
                    <section className="mb-8">
                        <h2 className="mb-3 text-xl font-semibold text-gray-800">
                            Appointments and Consultations
                        </h2>
                        <p className="text-gray-600">
                            Any appointment requests or consultation forms submitted through
                            the website do not guarantee confirmation until verified by our
                            clinic staff. We reserve the right to reschedule or cancel
                            appointments when necessary.
                        </p>
                    </section>

                    {/* Intellectual Property */}
                    <section className="mb-8">
                        <h2 className="mb-3 text-xl font-semibold text-gray-800">
                            Intellectual Property
                        </h2>
                        <p className="text-gray-600">
                            All content on this website including text, images, graphics,
                            branding, and logos are the property of Sai Ram Homeopathy Clinic
                            unless otherwise stated. Unauthorized use, reproduction, or
                            distribution of website content is prohibited.
                        </p>
                    </section>

                    {/* Third Party Links */}
                    <section className="mb-8">
                        <h2 className="mb-3 text-xl font-semibold text-gray-800">
                            Third-Party Links
                        </h2>
                        <p className="text-gray-600">
                            Our website may include links to third-party services such as
                            Google Maps or social media platforms. We are not responsible for
                            the content, privacy policies, or practices of these external
                            websites.
                        </p>
                    </section>

                    {/* Limitation of Liability */}
                    <section className="mb-8">
                        <h2 className="mb-3 text-xl font-semibold text-gray-800">
                            Limitation of Liability
                        </h2>
                        <p className="text-gray-600">
                            Sai Ram Homeopathy Clinic shall not be held liable for any direct,
                            indirect, incidental, or consequential damages arising from the use
                            of this website or reliance on the information provided.
                        </p>
                    </section>

                    {/* Changes */}
                    <section className="mb-8">
                        <h2 className="mb-3 text-xl font-semibold text-gray-800">
                            Changes to These Terms
                        </h2>
                        <p className="text-gray-600">
                            We may update or modify these Terms of Service at any time without
                            prior notice. Continued use of the website after changes are posted
                            constitutes acceptance of those updates.
                        </p>
                    </section>

                    {/* Contact */}
                    <section>
                        <h2 className="mb-3 text-xl font-semibold text-gray-800">
                            Contact Us
                        </h2>

                        <p className="text-gray-600">
                            If you have any questions about these Terms of Service, please
                            contact us:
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