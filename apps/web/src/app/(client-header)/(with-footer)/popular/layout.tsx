import type { Metadata } from 'next';
import { ROUTES } from '@/common/constants/routes';

export const metadata: Metadata = {
  title: '상명대 인기 동아리',
  description: '상명대학교 학생들이 많이 찾는 인기 동아리를 똑똑에서 확인하세요.',
  alternates: { canonical: ROUTES.POPULAR },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
