import seo from "@/lib/seo";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const path = `/public-restroom-partitions/${slug}`;
  return {
    ...seo[path],
    alternates: { canonical: path },
  };
}

export default function PublicProductLayout({ children }) {
  return children;
}
