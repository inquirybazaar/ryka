"use client"
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const RykaBenefits = ({ city }) => {
    const benefits = [
        {
            number: "01",
            title: "Superior Material Quality",
            description:
                "We use premium-grade HPL compact laminate that resists water, humidity, scratches and heavy usage, ensuring excellent durability and long-lasting performance.",
            icon: "✦",
        },
        {
            number: "02",
            title: `Preferred Manufacturer in ${city.name}`,
            description:
                "Ryka provides trusted toilet cubicle solutions for corporates, malls, airports, schools, gyms, fitness centres and commercial establishments.",
            icon: "◆",
        },
        {
            number: "03",
            title: "Experienced Installation Team",
            description:
                "Our experienced professionals ensure precise installation, durable fittings and quality workmanship for reliable restroom solutions.",
            icon: "✧",
        },
        {
            number: "04",
            title: "Nationwide Delivery & Installation",
            description:
                "From small installations to large commercial projects, Ryka provides pan-India delivery and professional installation services.",
            icon: "➜",
        },
        {
            number: "05",
            title: "Commitment to Excellence",
            description:
                "We focus on customer satisfaction, innovative solutions, dependable service and after-sales support to build lasting relationships.",
            icon: "★",
        },
        {
            number: "06",
            title: "Customized Designs",
            description:
                "Choose customized layouts, colours, finishes and configurations that complement your brand identity and restroom interiors.",
            icon: "✎",
        },
    ];
    return (
        <section className="relative overflow-hidden bg-white py-6 md:py-12">
            <div className="mx-auto max-w-7xl px-5 lg:px-8">
                {/* Heading */}
                <div className="mx-auto max-w-3xl text-center">

                    <span className="inline-flex items-center gap-3 text-sm font-bold uppercase tracking-[3px] text-[#026db5]">
                        <span className="h-[2px] w-8 bg-[#e2b832]" />
                        The Ryka Advantage
                        <span className="h-[2px] w-8 bg-[#e2b832]" />
                    </span>

                    <h2 className="mb-2 text-3xl font-extrabold leading-tight text-[#026db5] md:text-5xl">
                        Why Choose Ryka Restroom
                        <span className="text-[#e2b832]">
                            {" "}Cubicles in {city.name}?
                        </span>
                    </h2>

                    <p className="text-base leading-8 text-gray-500 md:text-lg">
                        Transform ordinary restrooms into modern, hygienic and
                        durable spaces with Ryka's premium HPL toilet cubicle
                        solutions.
                    </p>

                </div>

                {/* Swiper */}
                <Swiper
                    modules={[Autoplay, Pagination, Navigation]}
                    spaceBetween={22}
                    slidesPerView={1}
                    loop={true}
                    speed={700}
                    autoplay={{
                        delay: 3500,
                        disableOnInteraction: false,
                    }}
                    pagination={{
                        clickable: true,
                        el: ".ryka-pagination",
                    }}
                    navigation={{
                        prevEl: ".ryka-prev",
                        nextEl: ".ryka-next",
                    }}
                    breakpoints={{
                        576: {
                            slidesPerView: 2,
                            spaceBetween: 20,
                        },
                        992: {
                            slidesPerView: 3,
                            spaceBetween: 22,
                        },
                        1200: {
                            slidesPerView: 4,
                            spaceBetween: 22,
                        },
                    }}
                    className="!py-5"
                >
                    {benefits.map((item) => (
                        <SwiperSlide key={item.number} className="!h-auto">

                            <div className="group relative flex h-full md:min-h-[350px] flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white p-5 shadow-[0_8px_35px_rgba(2,109,181,0.07)] transition-all duration-500 hover:-translate-y-2 hover:border-[#026db5] hover:shadow-[0_18px_45px_rgba(2,109,181,0.15)]">

                                {/* Top Border */}
                                <div className="absolute left-0 top-0 h-1 w-full bg-[#e2b832] transition-colors duration-300 group-hover:bg-[#026db5]" />

                                {/* Number & Icon */}
                                <div className="mb-5 flex items-center justify-between">

                                    <span className="text-5xl font-black text-[#026db5]/20">
                                        {item.number}
                                    </span>

                                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#026db5] text-2xl text-white transition-all duration-300 group-hover:rotate-6 group-hover:bg-[#e2b832]">
                                        {item.icon}
                                    </div>

                                </div>

                                {/* Content */}
                                <h3 className="mb-4 text-xl font-bold leading-snug text-[#026db5]">
                                    {item.title}
                                </h3>

                                <p className="text-sm leading-7 text-gray-500">
                                    {item.description}
                                </p>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>

                {/* Slider Controls */}
                <div className="flex items-center justify-between">

                    <div className="ryka-pagination flex items-center gap-2" />

                    <div className="flex items-center gap-3">

                        <button
                            type="button"
                            aria-label="Previous slide"
                            className="ryka-prev flex h-11 w-11 items-center justify-center rounded-full border border-[#026db5] text-xl text-[#026db5] transition-all hover:bg-[#026db5] hover:text-white"
                        >
                            ←
                        </button>

                        <button
                            type="button"
                            aria-label="Next slide"
                            className="ryka-next flex h-11 w-11 items-center justify-center rounded-full border border-[#026db5] text-xl text-[#026db5] transition-all hover:bg-[#026db5] hover:text-white"
                        >
                            →
                        </button>

                    </div>

                </div>

            </div>

            {/* Pagination styling */}
            <style>{`
        .ryka-pagination .swiper-pagination-bullet {
          width: 9px;
          height: 9px;
          background: #cbd5e1;
          opacity: 1;
          transition: all 0.3s ease;
        }

        .ryka-pagination .swiper-pagination-bullet-active {
          width: 27px;
          border-radius: 20px;
          background: #e2b832;
        }
      `}</style>
        </section>
    );
};

export default RykaBenefits;
