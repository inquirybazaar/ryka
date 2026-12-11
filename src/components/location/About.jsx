
"use client";

import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import { ArrowRight, ChevronLeft, ChevronRight, CheckCircle2 } from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";

const featuredProducts = [
    {
        id: 1,
        productName: "Sky Hung",
        url: "/public-restroom-partitions/sky-hung",
        image: "/product/imgi_8_top-hung-2.webp",
    },
    {
        id: 2,
        productName: "Floatex",
        url: "/public-restroom-partitions/floatex",
        image: "/product/imgi_7_Swing-Lite-4.webp",
    },
    {
        id: 3,
        productName: "Nexus Evo",
        url: "/public-restroom-partitions/nexus-evo",
        image: "/product/imgi_9_Nexus-Evos.webp",
    },
    {
        id: 4,
        productName: "Nexus Canvas",
        url: "/public-restroom-partitions/nexus-canvas",
        image: "/product/imgi_10_Nexus-Canvas-1.webp",
    },
    {
        id: 5,
        productName: "Nexus Grand",
        url: "/public-restroom-partitions/nexus-grand",
        image: "/product/imgi_11_Nexus-Grand-2.webp",
    },
];

export default function About({ city }) {
    return (
        <section className="overflow-hidden bg-[#f4f8fc] py-10 sm:py-12 lg:py-15">
            <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-8 px-4 sm:px-8 lg:grid-cols-2 lg:gap-16">

                {/* LEFT CONTENT */}
                <div className="sm:order-1 order-2">
                    <span className="inline-flex items-center rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-semibold text-[#164b78]">
                        Ryka Restroom Cubicles
                    </span>

                    <h2 className="mt-2 text-2xl font-bold leading-tight text-[#102a43] sm:text-3xl lg:text-[35px]">
                        Our Toilet Cubicle Product Range <br />
                        Successful Installations & Designs
                    </h2>

                    <p className="mt-4 text-base leading-7 text-gray-600">
                        Ryka is a trusted Restroom Cubicle  in {city.name}, delivering the perfect balance of visual appeal and functional excellence for modern spaces. As a Toilet Cubicle , we specialize in high-quality restroom partitions made from High Pressure Compact Laminate (HPL) — a material known for its durability, hygiene, and reliability in high-traffic environments.
                    </p>

                    <div className="mt-5 space-y-2">
                        {[
                            "Premium quality HPL toilet partitions",
                            "Modern designs for commercial spaces",
                            "Durable and moisture-resistant materials",
                            "Professional installation and support",
                        ].map((item, index) => (
                            <div key={index} className="flex items-center gap-3">
                                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#e58b3b]" />
                                <span className="text-sm font-medium text-[#334e68] sm:text-base">
                                    {item}
                                </span>
                            </div>
                        ))}
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2 sm:gap-4">
                        <Link
                            href="/about-us"
                            className="inline-flex items-center gap-2 rounded-md bg-[#102a43] sm:px-6 px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-[#164b78]"
                        >
                            Know More About Us <ArrowRight size={17} />
                        </Link>

                        <Link
                            href="/contact-us"
                            className="inline-flex items-center gap-2 rounded-md border border-[#102a43] sm:px-6 px-4 py-3.5 text-sm font-semibold text-[#102a43] transition hover:bg-[#102a43] hover:text-white"
                        >
                            Get In Touch
                        </Link>
                    </div>
                </div>

                {/* RIGHT PRODUCT SWIPER */}
                <div className="relative min-w-0 sm:order-2 order-1">
                    <div className="mb-6 flex items-end justify-between gap-4">
                        <div>
                            <span className="text-sm font-semibold uppercase tracking-[2px] text-[#e58b3b]">
                                Explore Our Collection
                            </span>
                            <h3 className="mt-2 text-2xl font-bold text-[#102a43] sm:text-3xl">
                                Our Product Range
                            </h3>
                        </div>

                        <div className="flex shrink-0 gap-2">
                            <button
                                type="button"
                                className="about-prev flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 bg-white text-[#102a43] transition hover:bg-[#102a43] hover:text-white"
                                aria-label="Previous products"
                            >
                                <ChevronLeft size={20} />
                            </button>
                            <button
                                type="button"
                                className="about-next flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 bg-white text-[#102a43] transition hover:bg-[#102a43] hover:text-white"
                                aria-label="Next products"
                            >
                                <ChevronRight size={20} />
                            </button>
                        </div>
                    </div>

                    <Swiper
                        modules={[Autoplay, Navigation]}
                        navigation={{
                            prevEl: ".about-prev",
                            nextEl: ".about-next",
                        }}
                        autoplay={{
                            delay: 3000,
                            disableOnInteraction: false,
                            pauseOnMouseEnter: true,
                        }}
                        loop={true}
                        spaceBetween={18}
                        slidesPerView={1}
                        breakpoints={{
                            520: {
                                slidesPerView: 2,
                                spaceBetween: 18,
                            },
                        }}
                        className="about-product-swiper !pb-3"
                    >
                        {featuredProducts.map((product) => (
                            <SwiperSlide key={product.id}>
                                <Link
                                    href={product.url}
                                    className="group block overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                                >
                                    <div className="relative flex h-[260px] items-center justify-center overflow-hidden bg-white p-5 sm:h-[280px]">
                                        <Image
                                            src={product.image}
                                            alt={product.productName}
                                            fill
                                            sizes="(max-width: 520px) 100vw, 50vw"
                                            className="object- transition duration-500 group-hover:scale-105"
                                        />
                                    </div>

                                    <div className="flex items-center justify-between border-t border-gray-100 px-5 py-3">
                                        <h4 className="text-base font-bold text-[#102a43]">
                                            {product.productName}
                                        </h4>
                                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f4f8fc] text-[#102a43] transition group-hover:bg-[#e58b3b] group-hover:text-white">
                                            <ArrowRight size={17} />
                                        </span>
                                    </div>
                                </Link>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    <p className="mt-4 text-center text-xs text-gray-500">
                        Explore our range of modern restroom cubicle systems
                    </p>
                </div>

            </div>
        </section>
    );
}
