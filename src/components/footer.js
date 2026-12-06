import AppLink from '@/src/components/app-link';
import { cacheLife } from 'next/cache';

async function getCurrentYear() {
  'use cache';
  // Refresh daily so the year rolls over without a deploy.
  cacheLife('days');

  return new Date().getFullYear();
}

export default async function Footer() {
  const currentYear = await getCurrentYear();

  return (
    <footer className="mx-auto flex w-full max-w-[1040px] items-center justify-between px-5 py-8 text-sm text-brand-cream">
      <p>© {currentYear} Michael Hale</p>
      <ul className="flex items-center gap-4">
        <li>
          <AppLink
            className="text-brand-cream no-underline transition hover:text-white"
            href="https://github.com/mjhale"
            rel="noopener noreferrer"
            target="_blank"
          >
            GitHub
          </AppLink>
        </li>
      </ul>
    </footer>
  );
}
