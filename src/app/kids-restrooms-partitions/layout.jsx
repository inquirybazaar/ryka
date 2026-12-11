export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;
  return {
    alternates: {
      canonical: slug
        ? `/kids-restrooms-partitions/${slug}`
        : "/kids-restrooms-partitions",
    },
  };
}

export default function KidsLayout({ children }) {
  return children;
}
