"use client"
import React, { useState } from "react";
import axios from "axios";
import {
    ChevronDown,
    User,
    Mail,
    Phone,
    Package,
    MessageSquare,
    Send,
    Loader2,
    CheckCircle2,
    Plus,
    Minus,
} from "lucide-react";

const productOptions = [
    "HPL Toilet Cubicles",
    "Compact Laminate Partitions",
    "Urinal Partitions",
    "Shower Cubicles",
    "Locker Systems",
    "Toilet Cubicle Hardware",
    "Other",
];

const RykaFAQ = ({ city }) => {
    const faqs = [
        {
            question: `Why choose Ryka as a Toilet Cubicle Manufacturer in ${city.name}?`,
            answer:
                "Ryka Restroom Cubicles is a trusted toilet cubicle manufacturer serving corporates, malls, schools and institutions. We focus on blending modern aesthetics with unmatched durability. With expert installation and end-to-end service, we ensure every project is delivered on time and to high standards.",
        },
        {
            question: "What materials do you use for toilet cubicles?",
            answer:
                "We specialize in High Pressure Compact Laminate (HPL) panels. These are combined with premium-grade stainless steel and aluminum hardware to create durable, stylish and hygienic restroom partitions designed for long-term performance.",
        },
        {
            question: "Are your toilet cubicles waterproof?",
            answer:
                "Yes. Our HPL compact laminate cubicles offer excellent moisture and humidity resistance, making them ideal for restrooms in malls, gyms, airports, offices and other areas with frequent water exposure.",
        },
        {
            question: "Do you provide antibacterial surfaces?",
            answer:
                "Hygiene is a priority at Ryka. Our cubicles feature easy-to-clean surfaces, with antibacterial options available depending on the selected material and finish, helping maintain cleaner and more hygienic restrooms.",
        },
        {
            question: "How long does the installation process take?",
            answer:
                "We provide quick and hassle-free installation with minimum disruption. Depending on project size, site conditions and design requirements, our expert technicians can complete installations within a few days while maintaining precision and quality.",
        },
        {
            question: "Can you customize toilet cubicle designs?",
            answer:
                "Absolutely! We offer customized shades, textures, colours, layouts and finishes. Our team helps create modern restroom partitions that complement your project theme, interior design and functional requirements.",
        },
        {
            question: "Do you serve commercial spaces and public facilities?",
            answer:
                "Yes. We provide restroom solutions for offices, malls, airports, gyms, schools, hospitals, hotels, restaurants and public utilities. Our products are designed to meet the demands of frequent usage in high-traffic environments.",
        },
    ];

    const [activeFAQ, setActiveFAQ] = useState(0);
    const [loading, setLoading] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    const inputClass =
        "w-full h-[52px] rounded-lg border border-gray-200 bg-white px-4 text-sm text-gray-700 outline-none transition-all placeholder:text-gray-400 focus:border-[#026db5] focus:ring-2 focus:ring-[#026db5]/10";

    const handleSubmit = async (e) => {
        e.preventDefault();

        const form = e.currentTarget;
        const fd = new FormData(form);

        const name = fd.get("name")?.toString().trim();
        const email = fd.get("email")?.toString().trim();
        const phone = fd.get("phone")?.toString().trim();
        const product = fd.get("product")?.toString().trim();
        const message = fd.get("message")?.toString().trim();
        const webisteUrl = window.location.hostname + window.location.pathname;
        const formData = {
            platform: webisteUrl || "Ryka Restroom Cubicles",
            supplierToken: "6a9bb67ac077e066ff1e0d9e",
            platformEmail: "rykarestroomcubicle@gmail.com",
            name,
            phone,
            email,
            product,
            message,
            place: "N/A",
        };

        if (!/^\d{10}$/.test(formData.phone)) {
            alert("Enter a valid 10-digit phone number");
            return;
        }

        try {
            setLoading(true);

            const { data } = await axios.post(
                "https://brandbnalo.com/api/form/add",
                formData
            );

            console.log(data);

            form.reset();
            setShowSuccess(true);
        } catch (error) {
            console.error(error);
            alert("Something went wrong. Please try again later.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="relative overflow-hdden bg-white py-6 md:py-12">

            {/* Background Decoration */}
            {/* <div className="pointer-events-none absolute -top-40 -right-40 h-96 w-96 rounded-full bg-[#026db5]/5 blur-3xl" /> */}
            {/* <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-[#e2b832]/10 blur-3xl" /> */}

            <div className="relative mx-auto max-w-[1400px] px-5 lg:px-8">

                {/* Section Heading */}
                <div className="mb-5 md:mb-10 text-center">
                    <span className="mb-2 inline-flex items-center gap-3 text-sm font-bold uppercase tracking-[3px] text-[#026db5]">
                        <span className="h-[2px] w-8 bg-[#e2b832]" />
                        Frequently Asked Questions
                        <span className="h-[2px] w-8 bg-[#e2b832]" />
                    </span>

                    <h2 className="text-[23px] font-extrabold text-[#026db5] md:text-5xl">
                        Everything You Need to Know
                        <span className="block md:mt-2 text-[#e2b832]">
                            About Toilet Cubicles
                        </span>
                    </h2>
                </div>

                {/* Main Grid */}
                <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-12">
                    {/* LEFT FAQ SECTION */}
                    <div className="lg:col-span-7">
                        <div className="mb-5">
                            <span className="text-sm font-bold uppercase tracking-widest text-[#e2b832]">
                                Got Questions?
                            </span>

                            <h3 className="mt-2 text-2xl font-bold text-[#026db5] md:text-3xl">
                                Frequently Asked Questions
                            </h3>

                            {/* <p className="mt-2 text-sm leading-7 text-gray-500">
                                Explore our answers to help you make the right decision
                                for your restroom project.
                            </p> */}
                        </div>

                        <div className="space-y-4">

                            {faqs.map((faq, index) => {
                                const isOpen = activeFAQ === index;

                                return (
                                    <div
                                        key={index}
                                        className={`overflow-hidden rounded-xl border transition-all duration-300 ${isOpen
                                            ? "border-[#026db5]/30 bg-[#f7fbff] shadow-md shadow-[#026db5]/5"
                                            : "border-gray-200 bg-white hover:border-[#026db5]/30"
                                            }`}
                                    >

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setActiveFAQ(isOpen ? -1 : index)
                                            }
                                            aria-expanded={isOpen}
                                            className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left md:px-6"
                                        >

                                            <div className="flex items-center gap-4">

                                                <span
                                                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition-all ${isOpen
                                                        ? "bg-[#026db5] text-white"
                                                        : "bg-[#026db5]/10 text-[#026db5]"
                                                        }`}
                                                >
                                                    {String(index + 1).padStart(2, "0")}
                                                </span>

                                                <span
                                                    className={`text-sm font-bold leading-6 md:text-base ${isOpen
                                                        ? "text-[#026db5]"
                                                        : "text-gray-700"
                                                        }`}
                                                >
                                                    {faq.question}
                                                </span>

                                            </div>

                                            <span
                                                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all ${isOpen
                                                    ? "rotate-180 bg-[#e2b832] text-[#026db5]"
                                                    : "bg-gray-100 text-[#026db5]"
                                                    }`}
                                            >
                                                <ChevronDown size={18} />
                                            </span>

                                        </button>

                                        <div
                                            className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                                                }`}
                                        >
                                            <div className="overflow-hidden">
                                                <div className="border-t border-[#026db5]/10 px-5 pb-5 pt-4 pl-[76px] md:px-6 md:pl-[84px]">
                                                    <p className="text-sm leading-7 text-gray-600">
                                                        {faq.answer}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                    </div>
                                );
                            })}

                        </div>

                        {/* FAQ Bottom Note */}
                        <div className="mt-5 flex items-center gap-4 rounded-xl bg-[#026db5] p-5">

                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#e2b832] text-xl text-[#026db5]">
                                ?
                            </div>

                            <div>
                                <h4 className="font-bold text-white">
                                    Still have questions?
                                </h4>
                                <p className="mt-1 text-xs leading-6 text-white/75">
                                    Send us your enquiry and our team will be happy to help.
                                </p>
                            </div>

                        </div>

                    </div>

                    {/* RIGHT FORM SECTION */}
                    <div className="lg:col-span-5 sticky top-24">

                        <div className=" overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-[0_15px_55px_rgba(2,109,181,0.12)]">

                            {/* Form Header */}
                            <div className="relative overflow-hidden bg-[#026db5] px-7 py-5">

                                <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full border-[25px] border-white/5" />

                                <span className="relative inline-block rounded-full bg-[#e2b832] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#026db5]">
                                    Get In Touch
                                </span>

                                <h3 className="relative mt-2 text-2xl font-extrabold text-white md:text-3xl">
                                    Request a Free Quote
                                </h3>
                            </div>

                            {/* Form Body */}
                            <div className="p-5">

                                {showSuccess ? (

                                    <div className="py-12 text-center">

                                        <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-green-50 text-green-600">
                                            <CheckCircle2 size={42} />
                                        </div>

                                        <h3 className="text-2xl font-bold text-[#026db5]">
                                            Thank You!
                                        </h3>

                                        <p className="mt-3 text-sm leading-7 text-gray-500">
                                            Your enquiry has been submitted successfully.
                                            Our team will contact you soon.
                                        </p>

                                        <button
                                            type="button"
                                            onClick={() => setShowSuccess(false)}
                                            className="mt-7 rounded-lg bg-[#026db5] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#e2b832] hover:text-[#026db5]"
                                        >
                                            Send Another Enquiry
                                        </button>

                                    </div>

                                ) : (

                                    <form
                                        onSubmit={handleSubmit}
                                        className="w-full space-y-5"
                                    >

                                        {/* Name + Email */}
                                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                                            <Field icon={User} label="Your Name">
                                                <input
                                                    type="text"
                                                    name="name"
                                                    placeholder="Your Name"
                                                    required
                                                    autoComplete="name"
                                                    className={inputClass}
                                                />
                                            </Field>

                                            <Field icon={Mail} label="Your Email">
                                                <input
                                                    type="email"
                                                    name="email"
                                                    placeholder="you@example.com"
                                                    required
                                                    autoComplete="email"
                                                    className={inputClass}
                                                />
                                            </Field>

                                        </div>

                                        {/* Phone + Product */}
                                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                                            <Field icon={Phone} label="Phone Number">
                                                <input
                                                    type="tel"
                                                    name="phone"
                                                    placeholder="10-digit mobile number"
                                                    required
                                                    inputMode="numeric"
                                                    autoComplete="tel-national"
                                                    maxLength={10}
                                                    pattern="[0-9]{10}"
                                                    title="Enter a valid 10-digit phone number"
                                                    onChange={(e) => {
                                                        e.target.value = e.target.value.replace(
                                                            /\D/g,
                                                            ""
                                                        );
                                                    }}
                                                    className={inputClass}
                                                />
                                            </Field>

                                            <Field icon={Package} label="Select Product Type">
                                                <div className="relative">
                                                    <select
                                                        name="product"
                                                        required
                                                        defaultValue=""
                                                        className={`${inputClass} appearance-none pr-10 cursor-pointer`}
                                                    >
                                                        <option value="" disabled>
                                                            Product Type
                                                        </option>

                                                        {productOptions.map((option) => (
                                                            <option key={option} value={option}>
                                                                {option}
                                                            </option>
                                                        ))}
                                                    </select>

                                                    <ChevronDown
                                                        size={17}
                                                        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                                                    />
                                                </div>
                                            </Field>

                                        </div>

                                        {/* Message */}
                                        <Field
                                            icon={MessageSquare}
                                            label="Your Message"
                                            alignTop
                                        >
                                            <textarea
                                                name="message"
                                                placeholder="Tell us about your project, number of cubicles, location..."
                                                rows={4}
                                                required
                                                className={`${inputClass} h-auto min-h-[120px] resize-y py-3.5`}
                                            />
                                        </Field>

                                        {/* Consent */}
                                        <label className="flex cursor-pointer items-start gap-3">
                                            <input
                                                type="checkbox"
                                                required
                                                className="mt-1 h-[17px] w-[17px] shrink-0 accent-[#026db5]"
                                            />

                                            <span className="text-xs leading-6 text-gray-500">
                                                I agree to be contacted about my enquiry and
                                                accept the{" "}
                                                <a
                                                    href="/privacy-policy"
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="font-semibold text-[#026db5] underline"
                                                >
                                                    Privacy Policy
                                                </a>.
                                            </span>
                                        </label>

                                        {/* Submit */}
                                        <button
                                            type="submit"
                                            disabled={loading}
                                            className="group flex h-[54px] w-full items-center justify-center gap-3 rounded-lg bg-[#026db5] px-6 text-sm font-bold tracking-wide text-white shadow-lg shadow-[#026db5]/20 transition-all duration-300 hover:bg-[#e2b832] hover:text-[#026db5] disabled:cursor-not-allowed disabled:opacity-60"
                                        >

                                            {loading ? (
                                                <>
                                                    <Loader2 size={19} className="animate-spin" />
                                                    Sending...
                                                </>
                                            ) : (
                                                <>
                                                    Send Message
                                                    <Send
                                                        size={18}
                                                        className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5"
                                                    />
                                                </>
                                            )}

                                        </button>

                                        <p className="text-center text-xs text-gray-400">
                                            We respect your privacy. Your details are safe with us.
                                        </p>

                                    </form>

                                )}

                            </div>

                        </div>

                    </div>
                </div>

            </div>

        </section>
    );
};


// Reusable Form Field
const Field = ({ icon: Icon, label, children, alignTop = false }) => {
    return (
        <div className="group relative space-y-2">

            <label className="flex items-center gap-2 text-xs font-bold text-gray-700">
                <Icon size={15} className="text-[#026db5]" />
                {label}
            </label>

            <div className="relative">
                {children}
            </div>

        </div>
    );
};

export default RykaFAQ;
