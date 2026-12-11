
"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";

const projectTypes = [
  "Public Restroom Partition",
  "Kids Restroom Partition",
  "Urinal Partition",
  "Colors & finished",
  "Luxe Partition Systems",
  "Other",
];

const shades = [
  { name: "Cyan", code: "1003 AC", color: "#249594", dark: "#AEB8C0" },
  { name: "Sun Yellow", code: "1007 AC", color: "#F3D16A", dark: "#D1A83D" },
  { name: "Orange", code: "1008 AC", color: "#F19A48", dark: "#CF7831" },
  { name: "Graphite", code: "1011 AC", color: "#454B50", dark: "#303438" },
  { name: "Teak", code: "1016 AC", color: "#A77C4F", dark: "#805B37" },
  // { name: "Wild Lime", code: "1024 AC", color: "#8cc63e", dark: "#25412F" },
  { name: "Ocean Blue", code: "1025 AC", color: "#003c95", dark: "#20445E" },
];

const finishes = [
  "Matte",
  "Gloss",
  "Woodgrain",
  "Printed / Branded",
];



// Image path based on selected shade
// Example: Silver Grey -> /variant/silver-grey.webp
const getShadeImage = (shade) => {
  const imageName = shade.name
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-");
  console.log(imageName)

  return `/variant2/${imageName}.jpeg`;
};

export default function ShadeSelector() {
  const [selectedShade, setSelectedShade] = useState(0);
  const [selectedFinish, setSelectedFinish] = useState("Woodgrain");
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const shade = shades[selectedShade];

  // Close on Escape + lock page scroll while modal is open
  useEffect(() => {
    if (!showModal) return;

    const onKey = (e) => e.key === "Escape" && setShowModal(false);

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [showModal]);

  const handleQuote = () => {
    setSuccess(false);
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const fd = new FormData(form);

    const phone = fd.get("phone")?.toString().trim();

    if (!/^\d{10}$/.test(phone)) {
      return alert("Enter a valid 10-digit phone number");
    }

    const extra = fd.get("message")?.toString().trim();
    const projectType = fd.get("projectType")?.toString();
    const webisteUrl = window.location.hostname + window.location.pathname;
    const formData = {
      platform: webisteUrl || "Ryka Restroom Cubicles",
      supplierToken: "6a9bb67ac077e066ff1e0d9e",
      platformEmail: "rykarestroomcubicle@gmail.com",
      name: fd.get("name")?.toString().trim(),
      email: fd.get("email")?.toString().trim(),
      phone,
      product: projectType || "Restroom Cubicles",
      message: `Shade: ${shade.name} (${shade.code}) | Finish: ${selectedFinish}${extra ? ` | ${extra}` : ""
        }`,
      place: "N/A",
    };

    try {
      setLoading(true);
      await axios.post("https://brandbnalo.com/api/form/add", formData);
      form.reset();
      setSuccess(true);
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="w-full bg-[#f4f5f8] py-10 md:py-16 px-4">

      <div className="max-w-[1224px] mx-auto relative overflow-hidden rounded-[4px] border border-[#d5ad35] bg-[#026db5] text-white">

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-10 lg:gap-12 px-6 md:px-10 lg:px-[52px] py-10 md:py-[50px]">

          {/* LEFT SIDE */}
          <div>

            {/* Heading */}
            <div className="flex items-center gap-3 mb-3">
              <span className="w-11 h-[1px] bg-[#d9b42e]" />
              <span className="text-[#e2b832] text-[11px] font-bold tracking-[3px] uppercase">
                Shade Selector
              </span>
            </div>

            <h2 className="font-serif text-[31px] md:text-[38px] leading-tight mb-2">
              Try a shade on the cubicles
            </h2>

            <p className="text-[#c5cbd4] text-[15px] leading-[27px] max-w-[560px]">
              25+ colours with matte, gloss and woodgrain finishes
              — plus printed laminates for branding. Tap a swatch
              to preview it. Your pick carries into the quote form.
            </p>

            {/* Cubicle Preview - Actual Image */}
            <div className="mt-6 border border-[#b99a39]/50 bg-[#07162e] p-[10px] rounded-[2px]">

              <div className="h-[230px] sm:h-[255px] relative overflow-hidden">

                <AnimatePresence mode="wait" initial={false}>
                  <motion.img
                    key={shade.code}
                    src={getShadeImage(shade)}
                    alt={`${shade.name} restroom cubicle`}
                    initial={{
                      opacity: 0.65,
                      y: 12,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    exit={{
                      opacity: 0,
                      y: -8,
                    }}
                    transition={{
                      duration: 0.45,
                      ease: "easeOut",
                    }}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </AnimatePresence>

              </div>

              {/* Bottom Base */}
              <div className="h-[14px] bg-gradient-to-b from-[#244574] to-[#071b3d] border-t border-[#41618a]" />

            </div>

            {/* Selected Shade Information */}
            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

              {/* fixed-height text block so long names never change the layout */}
              <div className="min-w-0 flex-1">
                <p className="text-[10px] text-[#c2a24e] font-bold tracking-[2px] uppercase mb-1">
                  Now Previewing
                </p>

                <div className="h-[58px] overflow-hidden">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={shade.code + selectedFinish}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18 }}
                    >
                      <h3 className="font-serif text-[23px] md:text-[25px] font-bold leading-[30px] truncate">
                        {shade.name}
                      </h3>
                      <p className="text-[13px] leading-[22px] text-[#c5cbd4] truncate">
                        {shade.code} · {selectedFinish}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              <button
                onClick={handleQuote}
                className="shrink-0 whitespace-nowrap self-start sm:self-center bg-[#d9b431] text-[#111827] px-5 py-4 text-[11px] font-bold tracking-[1.5px] hover:bg-[#f0cd4b] transition-colors duration-300"
              >
                QUOTE IN THIS SHADE →
              </button>

            </div>

            {/* Finish Buttons */}
            <div className="flex flex-wrap gap-2 mt-6">

              {finishes.map((finish) => (
                <button
                  key={finish}
                  onClick={() => setSelectedFinish(finish)}
                  className={`px-4 py-3 text-[11px] font-bold tracking-[0.5px] border transition-all duration-300 ${selectedFinish === finish
                      ? "bg-[#d9b431] border-[#d9b431] text-[#101827]"
                      : "bg-[#244675]/70 border-[#52698c] text-[#d3dce8] hover:border-[#d9b431]"
                    }`}
                >
                  {finish.toUpperCase()}
                </button>
              ))}

            </div>

          </div>

          {/* RIGHT SIDE */}
          <div>

            {/* Colour Swatches */}
            <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-[9px] md:mt-50">

              {shades.map((item, index) => (
                <motion.button
                  key={item.code}
                  onClick={() => setSelectedShade(index)}
                  whileHover={{ scale: 1.07 }}
                  whileTap={{ scale: 0.93 }}
                  title={`${item.name} - ${item.code}`}
                  aria-label={`Select ${item.name}`}
                  aria-pressed={selectedShade === index}
                  className={`relative aspect-square w-full rounded-[2px] border-2 transition-all duration-200 ${selectedShade === index
                      ? "border-[#e6bc28] outline outline-1 outline-[#e6bc28] outline-offset-[2px] z-10"
                      : "border-white/10 hover:border-white/60"
                    }`}
                  style={{
                    backgroundColor: item.color,
                  }}
                >
                  {selectedShade === index && (
                    <motion.span
                      layoutId="selected-shade"
                      className="absolute inset-0 border border-black/20"
                    />
                  )}
                </motion.button>
              ))}

            </div>

            {/* Description */}
            <p className="text-[#b9c7d9] text-[13px] leading-[24px] mt-7">
              Showing: {shades.length} of 25+ shades from Ryka's
              Shade Spectrum. Woodgrains and printed laminates
              are available on request — ask for the full chart
              with your quote.
            </p>

            {/* Selected Colour Details */}
            <div className="mt-8 pt-5 border-t border-white/15 flex items-center gap-4">

              <motion.div
                key={shade.color}
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="w-12 h-12 rounded-sm border border-white/30 shadow-lg"
                style={{ backgroundColor: shade.color }}
              />

              <div>
                <p className="text-[10px] uppercase tracking-[2px] text-[#d5b342]">
                  Selected Colour
                </p>
                <p className="text-sm font-semibold mt-1">
                  {shade.name} ({shade.code})
                </p>
              </div>

              <div className="ml-auto text-right">
                <p className="text-[10px] uppercase tracking-[2px] text-[#d5b342]">
                  Finish
                </p>
                <p className="text-sm font-semibold mt-1">
                  {selectedFinish}
                </p>
              </div>

            </div>

          </div>

        </div>
      </div>

      {/* ENQUIRY MODAL */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/70 px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowModal(false)}
          >

            <motion.div
              initial={{ y: 20, scale: 0.97, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: 20, scale: 0.97, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[860px] max-h-[90vh] overflow-hidden rounded-[4px] border border-[#d5ad35] bg-white text-[#111827] grid grid-cols-1 md:grid-cols-2"
            >

              {/* Close button */}
              <button
                type="button"
                onClick={() => setShowModal(false)}
                aria-label="Close"
                className="absolute right-4 top-3 z-20 text-2xl leading-none text-gray-500 hover:text-black"
              >
                ×
              </button>

              {/* LEFT: Image */}
              <div className="relative hidden md:block min-h-[460px]">
                <img
                  src="/golder-cubicles-1536x800.webp"
                  alt="Ryka restroom cubicles"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b2147]/90 via-[#0b2147]/30 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <p className="text-[10px] font-bold tracking-[2px] uppercase text-[#e2b832] mb-2">
                    Your Selection
                  </p>

                  <div className="flex items-center gap-3">
                    <div
                      className="h-11 w-11 shrink-0 rounded-sm border border-white/40 shadow-lg"
                      style={{ backgroundColor: shade.color }}
                    />

                    <div>
                      <p className="font-serif text-[18px] font-bold leading-5">
                        {shade.name}
                      </p>
                      <p className="text-[12px] text-white/80 mt-1">
                        {shade.code} · {selectedFinish}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT: Form / Success */}
              <div className="overflow-y-auto max-h-[90vh] px-6 py-6 md:px-8 md:py-8">

                {success ? (
                  <div className="flex h-full flex-col items-center justify-center text-center py-10">

                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-100">
                      <svg
                        className="h-8 w-8 text-green-600"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>

                    <h3 className="text-xl font-semibold mb-2">
                      Quote Request Sent!
                    </h3>

                    <p className="text-sm text-gray-600 mb-5">
                      Our team will contact you shortly.
                    </p>

                    <button
                      onClick={() => setShowModal(false)}
                      className="bg-[#d9b431] px-6 py-2 text-[12px] font-bold tracking-[1.5px] hover:bg-[#f0cd4b]"
                    >
                      CLOSE
                    </button>

                  </div>
                ) : (
                  <>

                    <div className="flex items-center gap-3 mb-2">
                      <span className="w-8 h-[1px] bg-[#d9b42e]" />
                      <span className="text-[#b8921c] text-[10px] font-bold tracking-[3px] uppercase">
                        Enquiry
                      </span>
                    </div>

                    <h3 className="font-serif text-[24px] font-bold mb-1 pr-6">
                      Get a Quote
                    </h3>

                    <p className="text-[13px] text-gray-500 mb-4">
                      Share your details and we'll get back with pricing.
                    </p>

                    {/* Shade summary (shown on mobile where the image is hidden) */}
                    <div className="md:hidden flex items-center gap-3 mb-4 rounded-[2px] border border-gray-200 bg-gray-50 px-3 py-2">

                      <div
                        className="h-9 w-9 shrink-0 rounded-sm border border-black/20"
                        style={{ backgroundColor: shade.color }}
                      />

                      <div className="text-[12px] leading-4">
                        <p className="font-semibold">Restroom Cubicles</p>
                        <p className="text-gray-600">
                          {shade.name} · {shade.code} · {selectedFinish}
                        </p>
                      </div>

                    </div>

                    <form onSubmit={handleSubmit} className="space-y-3">

                      <input
                        name="name"
                        type="text"
                        required
                        placeholder="Your Name"
                        className="w-full h-11 px-3 border border-gray-300 text-[13px] outline-none focus:border-[#d9b431]"
                      />

                      <input
                        name="phone"
                        type="tel"
                        required
                        placeholder="Phone Number"
                        inputMode="numeric"
                        maxLength={10}
                        pattern="\d{10}"
                        title="Enter a valid 10-digit phone number"
                        className="w-full h-11 px-3 border border-gray-300 text-[13px] outline-none focus:border-[#d9b431]"
                      />

                      <input
                        name="email"
                        type="email"
                        required
                        placeholder="Your Email"
                        className="w-full h-11 px-3 border border-gray-300 text-[13px] outline-none focus:border-[#d9b431]"
                      />

                      <select
                        name="projectType"
                        required
                        defaultValue=""
                        className="w-full h-11 px-3 border border-gray-300 bg-white text-[13px] outline-none cursor-pointer focus:border-[#d9b431] invalid:text-gray-400"
                      >
                        <option value="" disabled>
                          Select project type
                        </option>

                        {projectTypes.map((type) => (
                          <option
                            key={type}
                            value={type}
                            className="text-[#111827]"
                          >
                            {type}
                          </option>
                        ))}
                      </select>

                      <textarea
                        name="message"
                        rows={3}
                        placeholder="Additional requirements (optional)"
                        className="w-full px-3 py-2 border border-gray-300 text-[13px] outline-none resize-none focus:border-[#d9b431]"
                      />

                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-[#d9b431] py-3 text-[12px] font-bold tracking-[1.5px] hover:bg-[#f0cd4b] disabled:opacity-60 disabled:cursor-not-allowed transition-all"
                      >
                        {loading ? "SENDING..." : "REQUEST QUOTE"}
                      </button>

                    </form>

                  </>
                )}

              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
