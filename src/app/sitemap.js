import cities from "@/lib/city";
import { getAllProducts, getProductHref } from "@/lib/catalog";
import { getBlogs } from "@/lib/blogs";

const BASE_URL = "https://toiletcubiclespartition.com";

const toAbsoluteUrl = (path) => {
  if (/^https?:\/\//i.test(path)) return path;
  return `${BASE_URL.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;
};

export const revalidate = 3600;

export default async function sitemap() {
  const staticRoutes = [
    { path: "/", changeFrequency: "weekly", priority: 1 },
    { path: "/about-us", changeFrequency: "monthly", priority: 0.8 },
    { path: "/blogs", changeFrequency: "daily", priority: 0.8 },
    { path: "/careers", changeFrequency: "monthly", priority: 0.6 },
    { path: "/clientele", changeFrequency: "monthly", priority: 0.7 },
    { path: "/colors-finished", changeFrequency: "monthly", priority: 0.7 },
    { path: "/contact-us", changeFrequency: "monthly", priority: 0.8 },
    { path: "/gallery", changeFrequency: "monthly", priority: 0.7 },
    { path: "/luxe-partition-systems", changeFrequency: "monthly", priority: 0.8 },
    { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.3 },
    { path: "/shipping-policy", changeFrequency: "yearly", priority: 0.3 },
    { path: "/refund-and-return-policy", changeFrequency: "yearly", priority: 0.3 },
    { path: "/public-restroom-partitions", changeFrequency: "weekly", priority: 0.9 },
    { path: "/kids-restrooms-partitions", changeFrequency: "weekly", priority: 0.8 },
    { path: "/solutions", changeFrequency: "monthly", priority: 0.8 },
    { path: "/terms-and-conditions", changeFrequency: "yearly", priority: 0.3 },
    { path: "/urinals-partitions", changeFrequency: "monthly", priority: 0.8 },
    { path: "/why-choose-us", changeFrequency: "monthly", priority: 0.7 },
  ];

  const entries = staticRoutes.map(
    ({ path, changeFrequency, priority }) => ({
      url: toAbsoluteUrl(path),
      changeFrequency,
      priority,
    })
  );

  for (const city of cities) {
    entries.push({
      url: toAbsoluteUrl(city.href),
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  for (const product of getAllProducts()) {
    entries.push({
      url: toAbsoluteUrl(getProductHref(product)),
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }

  try {
    const blogs = await getBlogs();
    for (const blog of blogs) {
      if (!blog.permalink) continue;

      const date = blog.date ? new Date(blog.date) : null;
      entries.push({
        url: toAbsoluteUrl(`/blogs/${blog.permalink}`),
        changeFrequency: "weekly",
        priority: 0.7,
        ...(date && !Number.isNaN(date.getTime()) ? { lastModified: date } : {}),
      });
    }
  } catch (error) {
    console.error("Unable to add blog URLs to sitemap:", error.message);
  }

  return entries;
}
