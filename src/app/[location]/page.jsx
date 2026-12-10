
import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import cities from "@/lib/city";
import About from "@/components/location/About";
import ShadeSelector from "@/components/ShadeSelector";
import ToiletCubicle from "@/components/location/ToiletCubicle";
import RykaBenefits from "@/components/location/RykaBenefits";
import RykaIndustries from "@/components/location/RykaIndustries";
import RykaFAQ from "@/components/location/RykaFAQ";

const BASE_URL = "https://toiletcubiclespartition.com";

// Find city using complete URL slug
const getCity = (slug) => {
    return cities.find((city) => {
        const citySlug = city.href
            .split("/")
            .filter(Boolean)[0];

        return citySlug.toLowerCase() === slug.toLowerCase();
    });
};

// Generate city pages
export async function generateStaticParams() {
    return cities.map((city) => ({
        location: city.href.split("/").filter(Boolean)[0],
    }));
}

// Dynamic SEO
export async function generateMetadata({ params }) {
    const { location } = await params;
    const city = getCity(location);

    if (!city) return {};

    const title = `Toilet Cubicle in ${city.name} | Ryka Restroom Cubicles`;

    const description = `Trusted Toilet Cubicle in ${city.name}, offering durable, stylish, and moisture-resistant restroom partitions for commercial, industrial, and institutional spaces. Get high-quality designs with professional installation at the best prices.`;

    return {
        title,
        description,
        alternates: {
            canonical: `${BASE_URL}${city.href}`,
        },
        openGraph: {
            title,
            description,
            url: `${BASE_URL}${city.href}`,
            siteName: "Toilet Cubicles Partition",
            type: "website",
        },
    };
}

// Dynamic City Page
export default async function LocationPage({ params }) {
    const { location } = await params;
    const city = getCity(location);

    if (!city) notFound();

    const description = `Trusted Toilet Cubicle in ${city.name}, offering durable, stylish, and moisture-resistant restroom partitions for commercial, industrial, and institutional spaces. Get high-quality designs with professional installation at the best prices.`;

    return (
        <main className="bg-white">
            <section
                className="relative overflow-hidden bg-cover bg-center bg-no-repeat pt-30 pb-10"
                style={{
                    backgroundImage: "url('/product/imgi_9_Nexus-Evos.webp')",
                }}
            >
                {/* Background overlay */}
                <div className="absolute inset-0 bg-white/35" />

                <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">

                    <div className="mb-6 flex items-center gap-2 text-sm text-gray-500">
                        <Link href="/">Home</Link>
                        <span>/</span>
                        <span>{city.name}</span>
                    </div>

                    <h1 className="text-4xl font-bold leading-tight text-[#25213A] sm:text-5xl lg:text-6xl">
                        Toilet Cubicle in{" "}
                        <span className="text-[#026eb8]">
                            {city.name}
                        </span>
                    </h1>

                    <p className="mt-6 max-w-3xl text-base leading-8 text-gray-600 sm:text-lg">
                        {description}
                    </p>

                    <div className="mt-9 flex flex-wrap gap-4">
                        <Link
                            href="/contact-us"
                            className="rounded-full bg-[#026eb8] px-8 py-4 font-semibold text-white"
                        >
                            Get Free Quote
                        </Link>

                        <a
                            href="tel:+919667233007"
                            className="rounded-full border border-[#fff] bg-white px-8 py-4 font-semibold text-[#026eb8]"
                        >
                            Call Now
                        </a>
                    </div>

                </div>
            </section>

            <About city={city} />

            <ShadeSelector city={city} />

            <ToiletCubicle city={city} />

            <RykaBenefits city={city} />

            <RykaIndustries city={city} />

            <RykaFAQ city={city} />
        </main>
    );
}
