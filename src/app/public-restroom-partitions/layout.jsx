export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;
  return {
    alternates: {
      canonical: slug
        ? `/public-restroom-partitions/${slug}`
        : "/public-restroom-partitions",
    },
  };
}

export default function PublicProductsLayout({ children }) {
  return children;
}
