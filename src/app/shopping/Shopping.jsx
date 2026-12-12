
"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    Search,
    SlidersHorizontal,
    ArrowUpDown,
    ArrowRight,
    X,
    Package,
    LayoutGrid,
    ChevronDown,
    ChevronRight,
    Filter,
    RotateCcw,
    ShoppingBag,
    Sparkles,
    ArrowUpRight,
    Phone,
} from "lucide-react";
import productData from "@/lib/data";
import { handleCallClick, handleWhatsappClick } from "@/lib/track";
import { FaWhatsapp } from "react-icons/fa";


export default function Shopping() {
    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All Products");
    const [sort, setSort] = useState("default");
    const [mobileFilter, setMobileFilter] = useState(false);

    const categories = useMemo(() => {
        const all = productData.flatMap(
            (product) => product.categories || []
        );

        return [...new Set(all)];
    }, []);

    const filteredProducts = useMemo(() => {
        let products = [...productData];

        if (selectedCategory !== "All Products") {
            products = products.filter((product) =>
                product.categories?.includes(selectedCategory)
            );
        }

        if (search.trim()) {
            products = products.filter((product) =>
                product.productName
                    ?.toLowerCase()
                    .includes(search.toLowerCase())
            );
        }

        if (sort === "az") {
            products.sort((a, b) =>
                a.productName.localeCompare(b.productName)
            );
        }

        if (sort === "za") {
            products.sort((a, b) =>
                b.productName.localeCompare(a.productName)
            );
        }

        return products;
    }, [search, selectedCategory, sort]);

    const resetFilters = () => {
        setSelectedCategory("All Products");
        setSearch("");
        setSort("default");
    };

    const SidebarContent = () => (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-[#102A43]">
                    Filters
                </h3>
                <button
                    onClick={resetFilters}
                    className="flex items-center gap-1 text-sm font-semibold text-[#026eb6] hover:text-[#E6B62E]"
                >
                    <RotateCcw size={14} />
                    Reset
                </button>
            </div>

            {/* Categories */}
            <div>
                <h4 className="mb-4 flex items-center gap-2 font-bold text-[#102A43]">
                    <LayoutGrid size={17} />
                    Categories
                </h4>

                <div className="space-y-1">
                    <button
                        onClick={() => setSelectedCategory("All Products")}
                        className={`flex w-full items-center justify-between rounded-lg px-3 py-3 text-left text-sm transition ${selectedCategory === "All Products"
                            ? "bg-[#102A43] font-semibold text-white"
                            : "text-gray-600 hover:bg-gray-100"
                            }`}
                    >
                        <span>All Products</span>
                        <span className="text-xs">
                            {productData.length}
                        </span>
                    </button>

                    {categories.map((category) => {
                        const count = productData.filter((product) =>
                            product.categories?.includes(category)
                        ).length;

                        return (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`flex w-full items-center justify-between rounded-lg px-3 py-3 text-left text-sm transition ${selectedCategory === category
                                    ? "bg-[#102A43] font-semibold text-white"
                                    : "text-gray-600 hover:bg-gray-100"
                                    }`}
                            >
                                <span>{category}</span>
                                <span className="text-xs">{count}</span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Contact Support */}
            <div className="rounded-xl mt-5 border border-gray-200 bg-gray-50 p-4">
                <h4 className="mb-3 text-sm font-bold text-[#102A43]">
                    Need Help Choosing?
                </h4>

                <p className="mb-4 text-xs leading-5 text-gray-500">
                    Talk to our team for product details, pricing and assistance.
                </p>

                <div className="flex items-center gap-3">
                    {/* Call */}
                    <a
                        onClick={() =>
                            handleCallClick({ source: "Shopping Sidebar" })
                        }
                        href="tel:+919667233007"
                        aria-label="Call us"
                        title="Call us"
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#169bc8] text-white shadow-[0_6px_20px_rgba(22,155,200,0.25)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#087eaa]"
                    >
                        <Phone className="h-5 w-5" />
                    </a>

                    {/* WhatsApp */}
                    <a
                        onClick={() =>
                            handleWhatsappClick({ source: "Shopping Sidebar" })
                        }
                        href="https://wa.me/919873516255"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Chat with us on WhatsApp"
                        title="Chat on WhatsApp"
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_6px_20px_rgba(37,211,102,0.25)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#1ebe5b]"
                    >
                        <FaWhatsapp className="h-6 w-6" />
                    </a>

                    <span className="text-xs font-semibold text-[#102A43]">
                        We're here to help!
                    </span>
                </div>
            </div>
        </div>
    );

    return (
        <main className="min-h-screen bg-[#F7F8FA]">
            {/* Banner */}
            <section className="relative overflow-hidden bg-[#026eb6]">
                <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full border border-white/30" />
                <div className="absolute -right-10 -top-20 h-72 w-72 rounded-full border border-white/20" />
                <div className="absolute bottom-0 left-1/2 h-40 w-40 rounded-full bg-orange-500/10 blur-3xl" />

                <div className="relative mx-auto max-w-[1400px] px-5 pt-25 md:px-8 md:pt-30 pb-10">
                    <div className="mb-5 flex items-center gap-2 text-sm text-gray-200">
                        <Link href="/" className="hover:text-white">
                            Home
                        </Link>
                        <ChevronRight size={14} />
                        <span className="text-[#E6B62E]">Shopping</span>
                    </div>

                    <div className="max-w-2xl">
                        <h1 className="text-4xl font-extrabold tracking-tight text-white md:text-6xl">
                            Explore Our
                            <span className="block text-[#E6B62E]">
                                Product Collection.
                            </span>
                        </h1>

                        <p className="mt-2 max-w-xl text-sm leading-7 text-gray-100 md:text-base">
                            Discover premium restroom cubicle systems
                            designed for modern spaces, lasting durability,
                            and exceptional functionality.
                        </p>
                    </div>
                </div>
            </section>

            {/* Products Section */}
            <section className="mx-auto max-w-[1550px] px-3 py-8 sm:py-12 md:px-8">
                {/* Top Toolbar */}
                <div className="mb-5 flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
                    <div>
                        <p className="text-sm font-medium text-[#E6B62E]">
                            OUR PRODUCTS
                        </p>
                        <h2 className="mt-1 text-2xl font-bold text-black md:text-3xl">
                            Browse Collection
                        </h2>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row">
                        {/* Search */}
                        <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 sm:w-72">
                            <Search size={18} className="text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search products..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full bg-transparent text-sm outline-none"
                            />
                            {search && (
                                <button onClick={() => setSearch("")}>
                                    <X size={16} className="text-gray-400" />
                                </button>
                            )}
                        </div>

                        {/* Mobile Filter */}
                        <button
                            onClick={() => setMobileFilter(true)}
                            className="flex items-center justify-center gap-2 rounded-xl bg-[#102A43] px-5 py-3 text-sm font-semibold text-white lg:hidden"
                        >
                            <SlidersHorizontal size={17} />
                            Filters
                        </button>

                        {/* Sorting */}
                        <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4">
                            <ArrowUpDown size={17} className="text-gray-400" />
                            <select
                                value={sort}
                                onChange={(e) => setSort(e.target.value)}
                                className="w-full bg-transparent py-3 text-sm font-medium text-gray-600 outline-none"
                            >
                                <option value="default">Default Sorting</option>
                                <option value="az">Name: A to Z</option>
                                <option value="za">Name: Z to A</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-5 lg:grid-cols-[300px_1fr]">

                    {/* Desktop Sidebar */}
                    <aside className="hidden h-fit sticky top-25 rounded-2xl border border-gray-200 bg-white p-4 lg:block">
                        <SidebarContent />
                    </aside>

                    {/* Products */}
                    <div>
                        {filteredProducts.length > 0 ? (
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                                {filteredProducts.map((product) => (
                                    <article key={product.id}
                                        className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl"
                                    >
                                        {/* Image */}
                                        <Link
                                            href={`/shopping${product.url}`}
                                            className="relative block overflow-hidden bg-[#F5F6F8]"
                                        >
                                            <div className="relative aspect-video overflow-hidden">
                                                <Image
                                                    src={product.mainImage.url}
                                                    alt={product.mainImage.alt || product.productName}
                                                    fill
                                                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                                                    className="transition-transform duration-500 group-hover:scale-105"
                                                />
                                            </div>

                                            <div className="absolute bottom-3 right-3 flex h-8 w-8 translate-y-3 items-center justify-center rounded-full bg-[#026eb6] text-white opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                                                <ArrowUpRight size={16} />
                                            </div>
                                        </Link>

                                        {/* Details */}
                                        <div className="px-3 py-2">
                                            <div className="flex items-center justify-between gap-2">
                                                <span className="text-xs font-semibold uppercase tracking-wider text-[#E6B62E]">
                                                    {product.series || "Ryka Collection"}
                                                </span>
                                                <span className="flex items-center gap-1 text-xs text-gray-400">
                                                    <Package size={13} />
                                                    #{product.id}
                                                </span>
                                            </div>

                                            <Link href={`/shopping${product.url}`}>
                                                <h3 className="text-xl font-bold text-black transition-colors group-hover:text-[#026eb6]">
                                                    {product.productName}
                                                </h3>
                                            </Link>

                                            <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-6 text-gray-500">
                                                {product.shortDescription ||
                                                    product.description ||
                                                    product.fullTitle}
                                            </p>

                                            <div className="my-2 border-t border-gray-100" />

                                            {/* Price - add actual prices to your data */}
                                            <div className="flex items-center justify-between gap-3">
                                                <div>
                                                    {product.newPrice != null ? (
                                                        <>
                                                            {/* <p className="text-xs text-gray-400">
                                                                Starting from
                                                            </p> */}
                                                            <div className="flex flex-wrap items-center gap-2">
                                                                <span className="text-xl font-extrabold text-[#102A43]">
                                                                    ₹{Number(product.newPrice).toLocaleString("en-IN")}
                                                                </span>
                                                                {product.oldPrice != null && (
                                                                    <span className="text-sm text-gray-400 line-through">
                                                                        ₹{Number(product.oldPrice).toLocaleString("en-IN")}
                                                                    </span>
                                                                )}
                                                            </div>
                                                        </>
                                                    ) : (
                                                        <span className="text-sm font-semibold text-[#102A43]">
                                                            Price on Request
                                                        </span>
                                                    )}
                                                </div>

                                                <div className="flex gap-2 items-center">
                                                    <a
                                                        onClick={() =>
                                                            handleWhatsappClick({ source: "Shopping Sidebar" })
                                                        }
                                                        href="https://wa.me/919873516255"
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        aria-label="Chat with us on WhatsApp"
                                                        title="Chat on WhatsApp"
                                                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#25D366] text-white shadow-[0_6px_20px_rgba(37,211,102,0.25)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#1ebe5b]"
                                                    >
                                                        <FaWhatsapp className="h-6 w-6" />
                                                    </a>

                                                    <Link
                                                        href={`/shopping${product.url}`}
                                                        className="flex shrink-0 items-center gap-2 rounded-lg bg-[#E6B62E] px-4 py-3 text-xs font-bold text-white transition hover:bg-[#026eb6]"
                                                    >
                                                        View
                                                        <ArrowRight size={15} />
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        ) : (
                            <div className="flex min-h-[350px] flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white px-5 text-center">
                                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 text-gray-400">
                                    <Search size={28} />
                                </div>
                                <h3 className="text-xl font-bold text-[#102A43]">
                                    No Products Found
                                </h3>
                                <p className="mt-2 text-sm text-gray-500">
                                    Try changing your search or category filters.
                                </p>
                                <button
                                    onClick={resetFilters}
                                    className="mt-5 rounded-lg bg-[#102A43] px-6 py-3 text-sm font-semibold text-white hover:bg-orange-500"
                                >
                                    Clear All Filters
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Mobile Filter Drawer */}
            {mobileFilter && (
                <div className="fixed inset-0 z-[9999] lg:hidden">
                    <button
                        aria-label="Close filters"
                        onClick={() => setMobileFilter(false)}
                        className="absolute inset-0 bg-black/50"
                    />

                    <div className="absolute right-0 top-0 h-full w-[88%] max-w-sm overflow-y-auto bg-white p-6 shadow-2xl">
                        <div className="mb-8 flex items-center justify-between">
                            <h2 className="text-xl font-bold text-[#102A43]">
                                Product Filters
                            </h2>
                            <button
                                onClick={() => setMobileFilter(false)}
                                className="rounded-full bg-gray-100 p-2"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <SidebarContent />

                        <button
                            onClick={() => setMobileFilter(false)}
                            className="mt-8 w-full rounded-xl bg-[#102A43] py-4 font-semibold text-white"
                        >
                            Show {filteredProducts.length} Products
                        </button>
                    </div>
                </div>
            )}
        </main>
    );
}
