
import Image from "next/image";
import Link from "next/link";

export default function ToiletCubicle({ city }) {
    const cityName = city?.name || "India";

    return (
        <section className="bg-white py-10 sm:py-12 lg:py-14">
            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">

                {/* LEFT IMAGE */}
                <div className="relative">
                    <div className="relative min-h-[350px] overflow-hidden rounded-2xl sm:min-h-[480px]">
                        <Image
                            src="/product/imgi_9_Nexus-Evos.webp"
                            alt={`Premium toilet cubicle installation in ${cityName}`}
                            fill
                            priority={false}
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object- bg-[#f4f8fc]"
                        />
                    </div>

                    <div className="absolute -bottom-5 right-5 rounded-xl bg-[#102a43] px-6 py-4 text-white shadow-xl sm:right-8">
                        <p className="text-2xl font-bold">Premium</p>
                        <p className="mt-1 text-sm text-gray-200">
                            HPL Restroom Solutions
                        </p>
                    </div>
                </div>

                {/* RIGHT CONTENT */}
                <div className="pt-4 lg:pt-0">
                    <span className="inline-flex rounded-full border border-orange-100 bg-orange-50 px-4 py-2 text-sm font-semibold text-[#d97732]">
                        Ryka Restroom Solutions
                    </span>

                    <h2 className="mt-2 text-3xl font-bold leading-tight text-[#102a43] sm:text-4xl">
                        Toilet Cubicle in {cityName}
                    </h2>

                    <div className="mt-4 space-y-3 text-base leading-7 text-gray-800">
                        <p>
                            Ryka is a trusted <strong className="font-semibold text-[#102a43]">
                                Restroom Cubicle manufacturer in {cityName}
                            </strong>, delivering the perfect balance of visual appeal and
                            functional excellence for modern spaces. We specialize in
                            <strong className="font-semibold text-[#102a43]">
                                {" "}high-quality restroom partitions made from High Pressure
                                Compact Laminate (HPL)
                            </strong> — a material known for its durability, hygiene, and
                            reliability in high-traffic environments.
                        </p>

                        <p>
                            With years of expertise as a
                            <Link href="/" className="font-semibold text-[#102a43]">
                                {" "}Toilet Cubicle manufacturer
                            </Link>, we ensure timely delivery, seamless distribution,
                            and expert installation for every project.
                        </p>

                        <p>
                            Our skilled team at Ryka brings precision, professionalism,
                            and long-lasting performance to restroom solutions across
                            industries.
                        </p>

                        <p>
                            From corporate offices to malls, airports, schools, gyms,
                            and public utilities, Ryka delivers reliable restroom
                            cubicle solutions designed to meet the needs of modern
                            commercial spaces.
                        </p>
                    </div>

                    <div className="mt-5">
                        <a
                            href="/contact-us"
                            className="inline-flex items-center justify-center rounded-md bg-[#102a43] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#e58b3b]"
                        >
                            Discuss Your Project
                            <span className="ml-3 text-lg">→</span>
                        </a>
                    </div>
                </div>

            </div>
        </section>
    );
}
