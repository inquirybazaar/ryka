"use client"
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const industries = [
    {
        number: "01",
        title: "Hospitals",
        description:
            "Hygienic, antibacterial and easy-to-clean HPL toilet cubicles designed for healthcare facilities.",
        icon: "✚",
    },
    {
        number: "02",
        title: "Restaurants",
        description:
            "Modern restroom cubicles that enhance customer comfort, privacy and the overall dining experience.",
        icon: "♨",
    },
    {
        number: "03",
        title: "Office Partitions",
        description:
            "Professional-grade toilet cubicles that complement corporate interiors with functionality and style.",
        icon: "▦",
    },
    {
        number: "04",
        title: "Schools & Universities",
        description:
            "Safe, durable and low-maintenance cubicles designed for student restrooms and educational institutions.",
        icon: "⌂",
    },
    {
        number: "05",
        title: "Parks",
        description:
            "Weather-resistant toilet cubicles built for outdoor public spaces and community facilities.",
        icon: "♧",
    },
    {
        number: "06",
        title: "Fitness Centers",
        description:
            "Moisture-resistant cubicles for gyms, spas, fitness studios and changing room facilities.",
        icon: "✦",
    },
    {
        number: "07",
        title: "Hotels",
        description:
            "Stylish and premium toilet cubicles that complement luxury hospitality interiors and guest facilities.",
        icon: "▤",
    },
    {
        number: "08",
        title: "Retirement Homes",
        description:
            "Accessible and thoughtfully designed toilet cubicles with elderly comfort and safety in mind.",
        icon: "♡",
    },
    {
        number: "09",
        title: "Industrial Areas",
        description:
            "Heavy-duty toilet cubicles engineered for demanding industrial environments and frequent usage.",
        icon: "⚙",
    },
    {
        number: "10",
        title: "Airports",
        description:
            "Durable, hygienic and easy-to-clean cubicles designed for busy airport restroom facilities.",
        icon: "✈",
    },
    {
        number: "11",
        title: "Corporate Offices",
        description:
            "Sleek and modern toilet cubicles that enhance office restroom aesthetics and employee comfort.",
        icon: "▥",
    },
    {
        number: "12",
        title: "Cinemas & Multiplexes",
        description:
            "Robust restroom cubicles built to handle high footfall and demanding public entertainment spaces.",
        icon: "▣",
    },
];

const RykaIndustries = () => {
    return (
        <section className="relative overflow-hidden bg-[#f7faff] py-6 md:py-12">

            {/* Decorative Background */}
            <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#026db5]/5 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-[#e2b832]/10 blur-3xl" />

            <div className="relative mx-auto max-w-7xl px-5 lg:px-8">

                {/* Heading */}
                <div className="mx-auto mb-5 max-w-3xl text-center">

                    <span className="inline-flex items-center gap-3 text-sm font-bold uppercase tracking-[3px] text-[#026db5]">
                        <span className="h-[2px] w-8 bg-[#e2b832]" />
                        Industries We Serve
                        <span className="h-[2px] w-8 bg-[#e2b832]" />
                    </span>

                    <h2 className="text-3xl font-extrabold leading-tight text-[#026db5] md:text-5xl">
                        Toilet Cubicle Solutions
                        <span className="block text-[#e2b832]">
                            For Every Industry
                        </span>
                    </h2>

                    {/* <p className="text-base leading-8 text-gray-500 md:text-lg">
                        From healthcare and hospitality to corporate and public
                        spaces, Ryka delivers premium HPL toilet cubicles
                        designed to meet the unique requirements of every industry.
                    </p> */}

                </div>

                {/* Industry Slider */}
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
                        el: ".industry-pagination",
                    }}
                    navigation={{
                        prevEl: ".industry-prev",
                        nextEl: ".industry-next",
                    }}
                    breakpoints={{
                        576: {
                            slidesPerView: 2,
                            spaceBetween: 18,
                        },
                        992: {
                            slidesPerView: 3,
                            spaceBetween: 20,
                        },
                        1200: {
                            slidesPerView: 4,
                            spaceBetween: 22,
                        },
                    }}
                    className="!py-5"
                >
                    {industries.map((industry) => (
                        <SwiperSlide key={industry.number} className="!h-auto">

                            <div className="group relative flex h-full md:min-h-[320px] flex-col overflow-hidden rounded-2xl border border-[#026db5]/10 bg-white p-5 shadow-[0_8px_30px_rgba(2,109,181,0.05)] transition-all duration-500 hover:-translate-y-2 hover:border-[#026db5] hover:shadow-[0_18px_40px_rgba(2,109,181,0.13)]">

                                {/* Number */}
                                <div className="absolute right-5 top-4 text-5xl font-black text-[#026db5]/15 transition-colors duration-300 group-hover:text-[#e2b832]/30">
                                    {industry.number}
                                </div>

                                {/* Icon */}
                                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#026db5]/10 text-3xl text-[#026db5] transition-all duration-300 group-hover:rotate-6 group-hover:bg-[#026db5] group-hover:text-white">
                                    {industry.icon}
                                </div>

                                {/* Content */}
                                <h3 className="mb-3 text-xl font-bold text-[#026db5] transition-colors group-hover:text-[#e2b832]">
                                    {industry.title}
                                </h3>

                                <p className="text-sm leading-7 text-gray-500">
                                    {industry.description}
                                </p>

                                {/* Bottom Accent */}
                                <div className="mt-auto flex items-center gap-2 pt-7">
                                    <span className="h-[3px] w-8 rounded-full bg-[#e2b832] transition-all duration-300 group-hover:w-14 group-hover:bg-[#026db5]" />
                                    <span className="text-xs font-bold uppercase tracking-wider text-[#026db5]">
                                        Ryka Solutions
                                    </span>
                                </div>

                                {/* Hover Bottom Border */}
                                <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#e2b832] transition-all duration-500 group-hover:w-full" />

                            </div>

                        </SwiperSlide>
                    ))}
                </Swiper>

                {/* Slider Navigation */}
                <div className="flex w-full flex-wrap items-center justify-between gap-4">

                    <div className="industry-pagination flex max-w-full flex-wrap items-center justify-center gap-2" />

                    <div className="ml-auto flex shrink-0 items-center gap-3">

                        <button
                            type="button"
                            aria-label="Previous industry"
                            className="industry-prev flex h-11 w-11 items-center justify-center rounded-full border border-[#026db5] bg-white text-xl text-[#026db5] transition-all hover:bg-[#026db5] hover:text-white"
                        >
                            ←
                        </button>

                        <button
                            type="button"
                            aria-label="Next industry"
                            className="industry-next flex h-11 w-11 items-center justify-center rounded-full border border-[#026db5] bg-white text-xl text-[#026db5] transition-all hover:bg-[#026db5] hover:text-white"
                        >
                            →
                        </button>

                    </div>

                </div>
            </div>

            {/* Pagination Styling */}
            <style>{`
        .industry-pagination .swiper-pagination-bullet {
          width: 9px;
          height: 9px;
          background: #026db5;
          opacity: 0.2;
          transition: all 0.3s ease;
        }

        .industry-pagination .swiper-pagination-bullet-active {
          width: 28px;
          border-radius: 20px;
          background: #e2b832;
          opacity: 1;
        }
      `}</style>

        </section>
    );
};

export default RykaIndustries;
