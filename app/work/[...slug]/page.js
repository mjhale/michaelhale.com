import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import TechnologyIconList from '@/src/components/technology-icon-list';
import { getAllWorkParams, getWorkProjectBySlug } from '@/src/lib/content';
import { getImageManifest } from '@/src/lib/image-manifest';
import { getMdxComponents } from '@/src/components/mdx-components';
import { pageMetadata } from '@/src/lib/metadata';

export function generateStaticParams() {
  return getAllWorkParams();
}

export async function generateMetadata({ params }) {
  const { slug = [] } = await params;
  const project = getWorkProjectBySlug(slug);

  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  return pageMetadata({
    title: project.title,
    description: project.summary,
    image: project.coverImageUrl,
  });
}

export default async function WorkDetailPage({ params }) {
  const { slug = [] } = await params;
  const project = getWorkProjectBySlug(slug);
  const imageManifest = getImageManifest();

  if (!project) {
    notFound();
  }

  return (
    <article data-page-theme={project.id}>
      <style>{`
        /* Instant navigation retains the previous page with an inline display override. */
        :root:has(article[data-page-theme="${project.id}"]:not([style*="display: none"])) {
          --page-body-bg: ${project.style.screenshot_shadow};
          --page-header-bg: ${project.style.screenshot_offset};
          --page-main-bg: ${project.style.screenshot_shadow};
        }
      `}</style>

      <h1 className="mt-1 text-3xl font-bold">{project.title}</h1>
      <p className="mt-2 text-md">{project.role}</p>
      <div className="mt-2">
        <TechnologyIconList technologies={project.technologies} />
      </div>

      <div className="prose mt-6 max-w-none">
        <MDXRemote
          components={getMdxComponents({
            backgroundImage: '/images/fractal-noise.svg',
            imageManifest,
            offsetColor: project.style.screenshot_offset,
            routePath: project.routePath,
            shadowColor: project.style.screenshot_shadow,
          })}
          source={project.body}
        />
      </div>
    </article>
  );
}
