import NotFoundHero from '@/components/sections/not-found/NotFoundHero.jsx';
import { notFoundSEO } from '@/data/seo.js';
import { useSEO } from '@/hooks/useSEO.js';
export default function NotFound() {
  useSEO(notFoundSEO);
  return <NotFoundHero />;
}
