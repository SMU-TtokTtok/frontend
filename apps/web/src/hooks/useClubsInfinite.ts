import { useInfiniteQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import { clubKey } from './queries/key';
import { getClubList, toClubListParams } from '@/components/home/clubList/api/clubList';
import { SearchQueryReturn } from './useSearchQuery';
import { isAuthError } from '@/common/util/isAuthError';
import { Clubs } from '@/common/model/clubInfinite';

interface UseClubListParams {
  selectedOptions: SearchQueryReturn;
  enabled?: boolean;
}

export const useClubsInfinite = ({ enabled, selectedOptions }: UseClubListParams) => {
  const { allClubList } = clubKey;
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, refetch, isLoading } =
    useInfiniteQuery<Clubs, Error>({
      queryKey: [allClubList, selectedOptions],
      queryFn: ({ pageParam }) =>
        getClubList(toClubListParams(selectedOptions, pageParam as string | undefined)),
      initialPageParam: undefined,
      getNextPageParam: (lastPage) => (lastPage.hasNext ? lastPage.nextCursor : undefined),
      enabled,
      // 서버가 이미 목록을 내려준 경우에는 재조회가 실패해도 오류 화면으로 바꾸지 않는다.
      throwOnError: (error, query) => {
        const hasLoadedClubs = query.state.data !== undefined;
        return !hasLoadedClubs && !isAuthError(error);
      },
    });

  const clubs = useMemo(
    () => (data ? data.pages.flatMap((page) => page.clubs) : []),
    [data],
  );

  return { fetchNextPage, hasNextPage, isFetchingNextPage, refetch, clubs, isLoading };
};
