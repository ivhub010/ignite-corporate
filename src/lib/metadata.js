import pages from "@/data/pages";
import { site } from "@/data/site";

export function pageMetadata(path) {
  const page = pages.find((item) => item.path === path);
  if (!page) return {};
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: path },
    openGraph: {
      title: page.title,
      description: page.description,
      url: path,
      siteName: site.name,
      type: "website",
      locale: "en_AE",
      images: [{ url: page.image }],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: [page.image],
    },
  };
}
