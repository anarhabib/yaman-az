import { PageTransition } from '@/components/motion/page-transition';

export default function Template({ children }: LayoutProps<'/[locale]'>) {
  return <PageTransition>{children}</PageTransition>;
}
