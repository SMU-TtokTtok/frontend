import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';
import { ROUTES } from '@/common/constants/routes';
import { setStaleQueryData } from '@/common/util/setStaleQueryData';
import ClubInfoPage from '@/components/clubInfo';
import { findClubInfo } from '@/components/clubInfo/api/getClubInfo';
import { sanitizeIntroHtml } from '@/components/clubInfo/sanitizeIntroHtml';
import { getAllClubs } from '@/components/home/clubList/api/clubList';
import { clubInfoKey } from '@/hooks/queries/key';

interface PageProps {
  params: Promise<{ clubId: string }>;
}

// 관리자 수정은 revalidateClub으로 즉시 반영하고, 마감일처럼 이벤트 없이 바뀌는 값은 이 주기로 보완한다.
// Next.js가 정적으로 분석하는 값이라 리터럴로 써야 한다. (1시간)
export const revalidate = 3600;

export async function generateStaticParams() {
  try {
    const clubs = await getAllClubs();
    return clubs.map(({ id }) => ({ clubId: id }));
  } catch (error) {
    // 빌드 중 API 장애가 있어도 배포는 진행하고, 상세 페이지는 첫 접속 때 생성한다.
    console.error('동아리 목록 조회 실패:', error);
    return [];
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { clubId } = await params;
  const club = await findClubInfo(clubId);
  if (!club) notFound();

  const title = `${club.name} - 상명대 동아리`;
  const description = club.summary || `상명대학교 동아리 ${club.name}의 소개와 모집 정보를 확인하세요.`;
  const url = ROUTES.CLUB_INFO(clubId);

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      images: [{ url: '/mainlogo.png', width: 600, height: 330, alt: `${club.name} 대표 이미지` }],
    },
  };
}

export default async function Page({ params }: PageProps) {
  const { clubId } = await params;
  const club = await findClubInfo(clubId);
  if (!club) notFound();

  const queryClient = new QueryClient();
  setStaleQueryData(queryClient, [clubInfoKey.clubInfo, clubId], club);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ClubInfoPage clubId={clubId} sanitizedIntroHtml={sanitizeIntroHtml(club.content ?? '')} />
    </HydrationBoundary>
  );
}
