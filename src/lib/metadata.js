import { getOptimizerSource } from '@/src/lib/image-manifest';
import { site } from '@/src/lib/site';

const defaultImage = '/images/charlotte-skyline.jpg';

// Open Graph fields are not derived from `title` and `description`, and a
// page's `openGraph` replaces the layout's, so every page builds the full set.
export function pageMetadata({
  description = site.description,
  image = defaultImage,
  title,
} = {}) {
  return {
    ...(title ? { title } : {}),
    description,
    alternates: {
      canonical: './',
    },
    openGraph: {
      description,
      images: [getOptimizerSource(image)],
      siteName: site.title,
      title: title ?? site.title,
      type: 'website',
      url: './',
    },
    twitter: {
      card: 'summary_large_image',
    },
  };
}
