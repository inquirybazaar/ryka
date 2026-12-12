
"use client";

import React, { useMemo, useState } from "react";
import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
    CheckCircle2,
    ChevronRight,
    Home,
    Phone,
    Ruler,
    ShieldCheck,
    X,
    ZoomIn,
    Package,
    MessageCircle, ShoppingBag, User, Mail, Loader2, MapPin
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

import productData from "@/lib/data";
import {
    handleCallClick,
    handleWhatsappClick,
} from "@/lib/track";

export default function ProductPage() {
    const params = useParams();
    const router = useRouter();

    const slug = Array.isArray(params.slug)
        ? params.slug[0]
        : params.slug;

    const product = productData.find(
        (item) =>
            item.url?.split("/").filter(Boolean).pop() === slug
    );

    const [activeImage, setActiveImage] = useState(
        product?.mainImage?.url || ""
    );

    const [previewImage, setPreviewImage] = useState(null);

    const galleryImages = useMemo(() => {
        if (!product) return [];

        return [
            product.mainImage?.url,
            ...(product.gallery || []).map((image) =>
                typeof image === "string" ? image : image.url
            ),
        ].filter(Boolean);
    }, [product]);

    if (!product) {
        return (
            <main className="flex min-h-[70vh] flex-col items-center justify-center bg-[#F7F8FA] px-5 text-center">
                <Package size={55} className="mb-5 text-gray-300" />

                <h1 className="text-3xl font-bold text-[#102A43]">
                    Product Not Found
                </h1>

                <p className="mt-3 text-gray-500">
                    The product you are looking for does not exist.
                </p>

                <Link
                    href="/shopping"
                    className="mt-6 flex items-center gap-2 rounded-lg bg-[#026eb6] px-6 py-3 font-semibold text-white"
                >
                    <ArrowLeft size={18} />
                    Back to Products
                </Link>
            </main>
        );
    }

    const price = Number(product.newPrice);
    const oldPrice = Number(product.oldPrice);

    const hasPrice =
        product.newPrice !== null &&
        product.newPrice !== undefined &&
        product.newPrice !== "";

    const hasOldPrice =
        product.oldPrice !== null &&
        product.oldPrice !== undefined &&
        product.oldPrice !== "";

    const formatPrice = (value) =>
        Number(value).toLocaleString("en-IN");

    const discount =
        hasPrice &&
            hasOldPrice &&
            oldPrice > price
            ? Math.round(((oldPrice - price) / oldPrice) * 100)
            : null;

    const whatsappMessage = encodeURIComponent(
        `Hello, I am interested in ${product.productName}. Please share more details and pricing.`
    );

    const [showCheckout, setShowCheckout] = useState(false);
    const [loading, setLoading] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [phoneError, setPhoneError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        const form = e.currentTarget;
        const fd = new FormData(form);

        const name = fd.get("name")?.toString().trim();
        const email = fd.get("email")?.toString().trim();
        const phone = fd.get("phone")?.toString().trim();
        const product = fd.get("product")?.toString().trim();
        const place = fd.get("place")?.toString().trim();

        const formData = {
            platform: window.location.hostname + window.location.pathname,
            supplierToken: "6a9bb67ac077e066ff1e0d9e",
            platformEmail: "rykarestroomcubicle@gmail.com",
            name,
            phone,
            email,
            product,
            message: `Buy Now enquiry for ${product}`,
            place,
        };

        if (!/^\d{10}$/.test(phone)) {
            setPhoneError("Enter a valid 10-digit phone number.");
            return;
        }

        setPhoneError("");

        try {
            setLoading(true);

            const { data } = await axios.post(
                "https://brandbnalo.com/api/form/add",
                formData
            );

            console.log(data);

            form.reset();
            setShowCheckout(false);
            setShowSuccess(true);
        } catch (error) {
            console.error(error);
            alert("Something went wrong. Please try again later.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-white">

            {/* Breadcrumb Banner */}
            <section className="relative overflow-hidden bg-[#026eb6] pt-28 pb-10 md:pt-36">
                <div className="absolute -right-20 -top-28 h-80 w-80 rounded-full border border-white/20" />
                <div className="absolute -right-10 -top-16 h-60 w-60 rounded-full border border-white/20" />

                <div className="relative mx-auto max-w-[1400px] px-5 md:px-8">
                    <div className="flex flex-wrap items-center gap-2 text-sm text-white/70">
                        <Link
                            href="/"
                            className="flex items-center gap-1 transition hover:text-white"
                        >
                            <Home size={14} />
                            Home
                        </Link>

                        <ChevronRight size={14} />

                        <Link
                            href="/shopping"
                            className="transition hover:text-white"
                        >
                            Shopping
                        </Link>

                        <ChevronRight size={14} />

                        <span className="font-semibold text-[#E6B62E]">
                            {product.productName}
                        </span>
                    </div>

                    <div className="mt-6 max-w-3xl">
                        <p className="mb-2 text-sm font-bold uppercase tracking-[3px] text-[#E6B62E]">
                            {product.brand || "Ryka Restroom Cubicles"}
                        </p>

                        <h1 className="text-3xl font-extrabold text-white md:text-5xl">
                            {product.productName}
                        </h1>

                        <p className="mt-3 text-sm leading-7 text-white/80 md:text-base">
                            {product.fullTitle || product.productName}
                        </p>
                    </div>
                </div>
            </section>

            {/* Main Product Section */}
            <section className="mx-auto max-w-[1500px] px-4 py-8 md:px-8 md:py-12">
                <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-14">
                    {/* Product Images */}
                    <div className="h-fit lg:sticky lg:top-25">
                        <div className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-[#F7F8FA]">
                            <div className="relative aspect-[4/3] w-full">
                                <Image
                                    src={activeImage || product.mainImage?.url}
                                    alt={product.mainImage?.alt || product.productName}
                                    fill
                                    priority
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    className="object-contain p-3 transition duration-500 group-hover:scale-105"
                                />
                            </div>

                            <button
                                onClick={() => setPreviewImage(activeImage)}
                                className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#102A43] shadow-lg transition hover:bg-[#026eb6] hover:text-white"
                                aria-label="Zoom product image"
                            >
                                <ZoomIn size={21} />
                            </button>

                            {discount && (
                                <span className="absolute left-4 top-4 rounded-lg bg-[#E6B62E] px-4 py-2 text-sm font-bold text-[#102A43]">
                                    {discount}% OFF
                                </span>
                            )}
                        </div>

                        {/* Thumbnail Gallery */}
                        {galleryImages.length > 1 && (
                            <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-5">
                                {galleryImages.map((image, index) => (
                                    <button
                                        key={`${image}-${index}`}
                                        onClick={() => setActiveImage(image)}
                                        className={`relative aspect-square overflow-hidden rounded-xl border-2 bg-[#F7F8FA] transition ${activeImage === image
                                            ? "border-[#026eb6]"
                                            : "border-gray-200 hover:border-[#E6B62E]"
                                            }`}
                                    >
                                        <Image
                                            src={image}
                                            alt={`${product.productName} view ${index + 1}`}
                                            fill
                                            sizes="120px"
                                            className="object-contain p-1"
                                        />
                                    </button>
                                ))}
                            </div>
                        )}

                        <div className="mt-5 flex flex-wrap gap-3">
                            <span className="flex items-center gap-2 rounded-lg bg-blue-50 px-4 py-2 text-xs font-semibold text-[#026eb6]">
                                <ShieldCheck size={16} />
                                Quality Hardware
                            </span>

                            <span className="flex items-center gap-2 rounded-lg bg-amber-50 px-4 py-2 text-xs font-semibold text-[#9A7410]">
                                <Ruler size={16} />
                                Custom Dimensions
                            </span>
                        </div>
                    </div>

                    {/* Product Information */}
                    <div>
                        <div className="flex flex-wrap items-center gap-2">
                            {product.brand && (
                                <span className="rounded-full bg-gray-100 px-4 py-2 text-xs font-semibold text-gray-600">
                                    {product.brand}
                                </span>
                            )}
                        </div>

                        <h2 className="mt-2 text-3xl font-extrabold leading-tight text-[#102A43] md:text-4xl">
                            {product.productName}
                        </h2>

                        <div className="my-4 h-px bg-gray-200" />

                        {/* Price */}
                        <div className="flex flex-col gap-5 rounded-2xl border border-gray-200 bg-[#F8FAFC] p-5 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                                    Product Price
                                </p>

                                {hasPrice ? (
                                    <div className="mt-2 flex flex-wrap items-center gap-3">
                                        <span className="text-3xl font-extrabold text-[#102A43] md:text-4xl">
                                            ₹{formatPrice(price)}
                                        </span>

                                        {hasOldPrice && (
                                            <span className="text-lg text-gray-400 line-through">
                                                ₹{formatPrice(oldPrice)}
                                            </span>
                                        )}

                                        {discount && (
                                            <span className="rounded-md bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
                                                Save {discount}%
                                            </span>
                                        )}
                                    </div>
                                ) : (
                                    <p className="mt-2 text-2xl font-extrabold text-[#102A43]">
                                        Price on Request
                                    </p>
                                )}

                                <p className="mt-2 text-xs text-gray-400">
                                    Contact our team for product details and pricing assistance.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => {
                                    setShowCheckout(true);
                                    setShowSuccess(false);
                                }}
                                className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#026eb6] px-7 py-4 font-bold text-white shadow-lg shadow-blue-900/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#102A43]"
                            >
                                <ShoppingBag size={19} />
                                Buy Now
                            </button>
                        </div>

                        {/* Product Highlights */}
                        <div className="mt-7">
                            <h3 className="mb-4 text-lg font-bold text-[#102A43]">
                                Product Information
                            </h3>

                            <div className="space-y-3">
                                {[
                                    ["Product", product.productName],
                                    ["Brand", product.brand],
                                    ["Series", product.series],
                                    ["Category", product.categories?.join(", ")],
                                ]
                                    .filter((item) => item[1])
                                    .map(([label, value]) => (
                                        <div
                                            key={label}
                                            className="flex flex-wrap justify-between gap-2 border-b border-gray-100 pb-3 text-sm"
                                        >
                                            <span className="font-medium text-gray-400">
                                                {label}
                                            </span>

                                            <span className="text-right font-semibold text-[#102A43]">
                                                {value}
                                            </span>
                                        </div>
                                    ))}
                            </div>
                        </div>

                        {/* Enquiry Buttons */}
                        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <a
                                href={`https://wa.me/919873516255?text=${whatsappMessage}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() =>
                                    handleWhatsappClick({
                                        source: "Product Detail Page",
                                        product: product.productName,
                                    })
                                }
                                className="flex items-center justify-center gap-3 rounded-xl bg-[#25D366] px-5 py-4 font-bold text-white shadow-lg shadow-green-100 transition hover:-translate-y-1 hover:bg-[#1ebe5b]"
                            >
                                <FaWhatsapp size={23} />
                                WhatsApp Enquiry
                            </a>

                            <a
                                href="tel:+919667233007"
                                onClick={() =>
                                    handleCallClick({
                                        source: "Product Detail Page",
                                        product: product.productName,
                                    })
                                }
                                className="flex items-center justify-center gap-3 rounded-xl bg-[#026eb6] px-5 py-4 font-bold text-white shadow-lg shadow-blue-100 transition hover:-translate-y-1 hover:bg-[#102A43]"
                            >
                                <Phone size={20} />
                                Call Now
                            </a>
                        </div>

                        <div className="mt-5 flex items-center gap-2 text-xs text-gray-400">
                            <CheckCircle2 size={16} className="text-green-500" />
                            Get assistance from our product specialists.
                        </div>
                    </div>
                </div>
            </section>

            {/* Description */}
            {product.description && (
                <section className="bg-[#F7F8FA] py-5">
                    <div className="mx-auto max-w-[1200px] px-5 md:px-8">
                        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm md:p-10">
                            <div className="mb-5">
                                <p className="text-xs font-bold uppercase tracking-[3px] text-[#E6B62E]">
                                    About The Product
                                </p>

                                <h2 className="mt-2 text-3xl font-extrabold text-[#102A43] md:text-4xl">
                                    Product Description
                                </h2>
                            </div>

                            <p className="text-sm leading-8 text-gray-600 md:text-base">
                                {product.description}
                            </p>

                            {product.fullTitle && (
                                <p className="mt-5 border-l-4 border-[#E6B62E] pl-4 text-sm font-semibold leading-7 text-[#102A43]">
                                    {product.fullTitle}
                                </p>
                            )}
                        </div>
                    </div>
                </section>
            )}

            {/* Hardware and Accessories */}
            {product.hardwareAndAccessories?.length > 0 && (
                <section className="mx-auto max-w-[1400px] px-5 py-12 md:px-8 md:py-15">
                    <div className="mb-5 flex flex-col justify-between gap-4 md:flex-row md:items-end">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[3px] text-[#E6B62E]">
                                Product Components
                            </p>

                            <h2 className="mt-2 text-3xl font-extrabold text-[#102A43] md:text-4xl">
                                Hardware & Accessories
                            </h2>
                        </div>

                        <span className="w-fit rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-[#026eb6]">
                            {product.hardwareAndAccessories.length} Components
                        </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                        {product.hardwareAndAccessories.map((item, index) => (
                            <div
                                key={`${item.name}-${index}`}
                                className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
                            >
                                <button
                                    onClick={() => setPreviewImage(item.image)}
                                    className="relative block h-40 w-full w-full overflow-hidden bg-[#F7F8FA]"
                                    aria-label={`View ${item.name}`}
                                >
                                    <Image
                                        src={item.image}
                                        alt={item.name}
                                        fill
                                        sizes="(max-width: 640px) 50vw, 25vw"
                                        className="object-contain transition bg-white duration-500 group-hover:scale-110"
                                    />
                                </button>

                                <div className="p-2">
                                    <h3 className="text-sm border-t border-gray-200 items-center flex justify-center text-center font-bold text-[#102A43] md:text-base">
                                        {item.name}
                                    </h3>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Dimensions */}
            {product.dimensions?.specifications?.length > 0 && (
                <section className="bg-[#F7F8FA] py-8 md:py-10">
                    <div className="mx-auto max-w-[1200px] px-5 md:px-8">
                        <div className="mb-5">
                            <p className="text-xs font-bold uppercase tracking-[3px] text-[#E6B62E]">
                                Technical Details
                            </p>

                            <h2 className="text-3xl font-extrabold text-[#102A43] md:text-4xl">
                                Product Dimensions
                            </h2>
                        </div>

                        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
                            <div className="flex items-center justify-between bg-[#102A43] px-5 py-4 text-white">
                                <h3 className="font-bold">
                                    Dimension Specifications
                                </h3>

                                <Ruler size={20} className="text-[#E6B62E]" />
                            </div>

                            <div className="divide-y divide-gray-100">
                                {product.dimensions.specifications.map(
                                    (item, index) => (
                                        <div
                                            key={`${item.specification}-${index}`}
                                            className="grid grid-cols-2 gap-4 px-5 py-4 transition hover:bg-blue-50/50 md:px-7"
                                        >
                                            <span className="text-sm font-medium text-gray-500">
                                                {item.specification}
                                            </span>

                                            <span className="text-right text-sm font-bold text-[#102A43]">
                                                {item.measurement} {product.dimensions.unit}
                                            </span>
                                        </div>
                                    )
                                )}
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* Dimension Drawings */}
            {product.dimensions?.drawings?.length > 0 && (
                <section className="mx-auto max-w-[1400px] px-5 py-10 md:px-8 md:py-15">
                    <div className="mb-5">
                        <p className="text-xs font-bold uppercase tracking-[3px] text-[#E6B62E]">
                            Technical Reference
                        </p>

                        <h2 className="mt-2 text-3xl font-extrabold text-[#102A43] md:text-4xl">
                            Dimension Drawings
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        {product.dimensions.drawings.map((drawing, index) => (
                            <div
                                key={`${drawing.name}-${index}`}
                                className="overflow-hidden rounded-2xl border border-gray-200 bg-white"
                            >
                                <button
                                    onClick={() => setPreviewImage(drawing.image)}
                                    className="relative block aspect-[4/3] w-full bg-white"
                                >
                                    <Image
                                        src={drawing.image}
                                        alt={drawing.name}
                                        fill
                                        sizes="(max-width: 768px) 100vw, 50vw"
                                        className="object-contain p-4 transition duration-500 hover:scale-105"
                                    />

                                    <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#026eb6] text-white shadow-lg">
                                        <ZoomIn size={19} />
                                    </span>
                                </button>

                                <div className="border-t border-gray-100 px-5 py-4">
                                    <h3 className="font-bold text-[#102A43]">
                                        {drawing.name}
                                    </h3>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            <div className="mb-8 bg-[#ededef] rounded-xl max-w-[1400px] mx-auto px-2">
                <form
                    onSubmit={handleSubmit}
                    className="grid grid-cols-1 gap-3 p-3 sm:grid-cols-2 lg:grid-cols-5 lg:items-end sm:p-5"
                >
                    {/* Name */}
                    <div>
                        <label className="mb-2 block text-sm font-bold text-gray-700">
                            Full Name <span className="text-red-500">*</span>
                        </label>

                        <div className="relative">
                            <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

                            <input
                                type="text"
                                name="name"
                                placeholder="Enter full name"
                                required
                                minLength={2}
                                maxLength={80}
                                autoComplete="name"
                                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-10 pr-3 text-sm outline-none transition focus:border-[#026eb6] focus:bg-white focus:ring-2 focus:ring-blue-100"
                            />
                        </div>
                    </div>

                    {/* Email */}
                    <div>
                        <label className="mb-2 block text-sm font-bold text-gray-700">
                            Email Address <span className="text-red-500">*</span>
                        </label>

                        <div className="relative">
                            <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

                            <input
                                type="email"
                                name="email"
                                placeholder="Enter email address"
                                required
                                maxLength={254}
                                autoComplete="email"
                                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-10 pr-3 text-sm outline-none transition focus:border-[#026eb6] focus:bg-white focus:ring-2 focus:ring-blue-100"
                            />
                        </div>
                    </div>

                    {/* Phone */}
                    <div>
                        <label className="mb-2 block text-sm font-bold text-gray-700">
                            Contact Number <span className="text-red-500">*</span>
                        </label>

                        <div className="relative">
                            <Phone size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

                            <span className="absolute left-10 top-1/2 -translate-y-1/2 border-r border-gray-200 pr-2 text-sm font-semibold text-gray-500">
                                +91
                            </span>

                            <input
                                type="tel"
                                name="phone"
                                placeholder="10-digit number"
                                required
                                inputMode="numeric"
                                autoComplete="tel-national"
                                maxLength={10}
                                onChange={(e) => {
                                    e.target.value = e.target.value.replace(/\D/g, "").slice(0, 10);
                                    setPhoneError("");
                                }}
                                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-[4.5rem] pr-3 text-sm outline-none transition focus:border-[#026eb6] focus:bg-white focus:ring-2 focus:ring-blue-100"
                            />
                        </div>

                        {phoneError && (
                            <p className="mt-1 text-xs font-medium text-red-500">
                                {phoneError}
                            </p>
                        )}
                    </div>

                    {/* Place */}
                    <div>
                        <label className="mb-2 block text-sm font-bold text-gray-700">
                            City / Place <span className="text-red-500">*</span>
                        </label>

                        <div className="relative">
                            <MapPin size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

                            <input
                                type="text"
                                name="place"
                                placeholder="Enter your city"
                                required
                                minLength={2}
                                maxLength={100}
                                autoComplete="address-level2"
                                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-10 pr-3 text-sm outline-none transition focus:border-[#026eb6] focus:bg-white focus:ring-2 focus:ring-blue-100"
                            />
                        </div>
                    </div>

                    {/* Submit */}
                    <div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#026eb6] px-4 py-3.5 font-bold text-white shadow-lg shadow-blue-900/15 transition-all hover:bg-[#102A43] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? (
                                <>
                                    <Loader2 size={19} className="animate-spin" />
                                    Submitting...
                                </>
                            ) : (
                                <>
                                    Submit Enquiry
                                    <ShoppingBag size={18} />
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>

            {/* Image Preview Modal */}
            {previewImage && (
                <div
                    className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/90 p-4"
                    onClick={() => setPreviewImage(null)}
                >
                    <button
                        onClick={() => setPreviewImage(null)}
                        className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#102A43]"
                        aria-label="Close image preview"
                    >
                        <X size={23} />
                    </button>

                    <div
                        className="relative h-[80vh] w-full max-w-5xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <Image
                            src={previewImage}
                            alt="Product image preview"
                            fill
                            sizes="100vw"
                            className="object-contain"
                        />
                    </div>
                </div>
            )}

            {/* Checkout Modal */}
            {showCheckout && (
                <div
                    className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 px-4 py-6 backdrop-blur-sm"
                    onClick={(e) => {
                        if (e.target === e.currentTarget && !loading) {
                            setShowCheckout(false);
                        }
                    }}
                >
                    <div className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl">

                        {/* Header */}
                        <div className="relative bg-[#102A43] px-4 py-4 text-white sm:px-6">
                            <button
                                type="button"
                                onClick={() => setShowCheckout(false)}
                                disabled={loading}
                                className="absolute sm:right-5 right-2 top-2 sm:top-5 rounded-full bg-white/10 p-2 transition hover:bg-white/20 disabled:opacity-50"
                            >
                                <X size={20} />
                            </button>

                            {/* <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
                                <ShoppingBag size={24} />
                            </div> */}

                            <p className="text-[10px] sm:text-xs font-bold uppercase tracking-[2px] text-blue-200">
                                Ryka Restroom Cubicles
                            </p>

                            <h2 className="text-xl sm:text-2xl font-extrabold">
                                Complete Your Enquiry
                            </h2>

                            <p className="mt-1 text-xs sm:text-sm text-gray-300">
                                Share your details and our team will contact you shortly.
                            </p>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="space-y-4 p-3 sm:p-5">

                            {/* Selected Product */}
                            <div className="rounded-xl flex items-center justify-between border border-blue-100 bg-blue-50 p-3">
                                <p className="text-xs font-bold uppercase tracking-wider text-blue-500">
                                    Selected Product
                                </p>

                                <p className="font-bold text-[#102A43]">
                                    {product.productName}
                                </p>

                                <input
                                    type="hidden"
                                    name="product"
                                    value={product.productName}
                                />
                            </div>

                            {/* Name */}
                            <div>
                                <label className="mb-2 block text-sm font-bold text-gray-700">
                                    Full Name <span className="text-red-500">*</span>
                                </label>

                                <div className="relative">
                                    <User
                                        size={18}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                    />

                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="Enter your full name"
                                        required
                                        minLength={2}
                                        maxLength={80}
                                        autoComplete="name"
                                        className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-11 pr-4 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#026eb6] focus:bg-white focus:ring-2 focus:ring-blue-100"
                                    />
                                </div>
                            </div>

                            {/* Email */}
                            <div>
                                <label className="mb-2 block text-sm font-bold text-gray-700">
                                    Email Address <span className="text-red-500">*</span>
                                </label>

                                <div className="relative">
                                    <Mail
                                        size={18}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                    />

                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="Enter your email address"
                                        required
                                        maxLength={254}
                                        autoComplete="email"
                                        className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-11 pr-4 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#026eb6] focus:bg-white focus:ring-2 focus:ring-blue-100"
                                    />
                                </div>
                            </div>

                            {/* Phone */}
                            <div>
                                <label className="mb-2 block text-sm font-bold text-gray-700">
                                    Contact Number <span className="text-red-500">*</span>
                                </label>

                                <div className="relative">
                                    <Phone
                                        size={18}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                    />

                                    <div className="absolute left-11 top-1/2 -translate-y-1/2 border-r border-gray-200 pr-3 text-sm font-semibold text-gray-500">
                                        +91
                                    </div>

                                    <input
                                        type="tel"
                                        name="phone"
                                        placeholder="10-digit mobile number"
                                        required
                                        inputMode="numeric"
                                        autoComplete="tel-national"
                                        maxLength={10}
                                        onChange={(e) => {
                                            e.target.value = e.target.value
                                                .replace(/\D/g, "")
                                                .slice(0, 10);

                                            setPhoneError("");
                                        }}
                                        className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-[5.5rem] pr-4 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#026eb6] focus:bg-white focus:ring-2 focus:ring-blue-100"
                                    />
                                </div>

                                {phoneError && (
                                    <p className="mt-2 text-xs font-medium text-red-500">
                                        {phoneError}
                                    </p>
                                )}
                            </div>

                            {/* Place */}
                            <div>
                                <label className="mb-2 block text-sm font-bold text-gray-700">
                                    City / Place <span className="text-red-500">*</span>
                                </label>

                                <div className="relative">
                                    <MapPin
                                        size={18}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                    />

                                    <input
                                        type="text"
                                        name="place"
                                        placeholder="Enter your city or location"
                                        required
                                        minLength={2}
                                        maxLength={100}
                                        autoComplete="address-level2"
                                        className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-11 pr-4 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#026eb6] focus:bg-white focus:ring-2 focus:ring-blue-100"
                                    />
                                </div>
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#026eb6] px-6 py-4 font-bold text-white shadow-lg shadow-blue-900/15 transition-all hover:bg-[#102A43] disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 size={19} className="animate-spin" />
                                        Submitting...
                                    </>
                                ) : (
                                    <>
                                        Submit Enquiry
                                        <ShoppingBag size={18} />
                                    </>
                                )}
                            </button>

                            {/* <p className="text-center text-xs leading-relaxed text-gray-400">
                                By submitting this form, you agree to be contacted by our
                                team regarding this product.
                            </p> */}
                        </form>
                    </div>
                </div>
            )}

            {/* Success Modal */}
            {showSuccess && (
                <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm">
                    <div className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-2xl">

                        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
                            <CheckCircle2 size={42} className="text-green-600" />
                        </div>

                        <h2 className="mt-6 text-2xl font-extrabold text-[#102A43]">
                            Enquiry Submitted!
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-gray-500">
                            Thank you for your interest in {product.productName}.
                            Our team will contact you shortly.
                        </p>

                        <button
                            type="button"
                            onClick={() => setShowSuccess(false)}
                            className="mt-7 w-full rounded-xl bg-[#026eb6] px-6 py-4 font-bold text-white transition hover:bg-[#102A43]"
                        >
                            Continue Browsing
                        </button>
                    </div>
                </div>
            )}
        </main>
    );
}
