import type { Metadata } from 'next';
import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';
import { ROUTES } from '@/common/constants/routes';
import { setStaleQueryData } from '@/common/util/setStaleQueryData';
import HomePage from '@/components/home/page';
import { getClubList, toClubListParams } from '@/components/home/clubList/api/clubList';
import { getPopularList } from '@/components/home/popularClubList/api/popularList';
import { clubKey } from '@/hooks/queries/key';

type filter = Record<string, string | string[] | undefined>;

// 메인은 요청마다 렌더링되므로, 방문할 때마다 백엔드를 호출하지 않도록 조회 결과를 짧게 캐시한다.
const CLUB_LIST_CACHE = { next: { revalidate: 60 } };

export const metadata: Metadata = {
  alternates: { canonical: ROUTES.HOME },
};

export default async function Page({ searchParams }: { searchParams: Promise<filter> }) {
  const filter = await searchParams;
  const queryClient = await prefetchHomeClubs(filter);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <HomePage filter={filter} />
    </HydrationBoundary>
  );
}

/** 조회에 실패한 목록은 비워 두고 브라우저가 직접 조회하게 한다. */
async function prefetchHomeClubs(filter: filter) {
  const queryClient = new QueryClient();
  const [clubs, popularClubs] = await Promise.allSettled([
    getClubList(toClubListParams(filter), CLUB_LIST_CACHE),
    getPopularList(CLUB_LIST_CACHE),
  ]);

  if (clubs.status === 'fulfilled') {
    setStaleQueryData(queryClient, [clubKey.allClubList, filter], {
      pages: [clubs.value],
      pageParams: [undefined],
    });
  }
  if (popularClubs.status === 'fulfilled') {
    setStaleQueryData(queryClient, [clubKey.popularClubList], popularClubs.value);
  }

  return queryClient;
}
