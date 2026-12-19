import seo from "@/lib/seo";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const path = `/kids-restrooms-partitions/${slug}`;
  return {
    ...seo[path],
    alternates: { canonical: path },
  };
}

export default function KidsProductLayout({ children }) {
  return children;
}
