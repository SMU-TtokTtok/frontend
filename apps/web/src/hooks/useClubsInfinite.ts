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
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
    refetch,
    isLoading,
  } = useInfiniteQuery<Clubs, Error>({
    queryKey: [allClubList, selectedOptions],
    queryFn: ({ pageParam }) =>
      getClubList(toClubListParams(selectedOptions, pageParam as string | undefined)),
    initialPageParam: undefined,
    getNextPageParam: (lastPage) => (lastPage.hasNext ? lastPage.nextCursor : undefined),
    enabled,
    // 이미 보여준 목록이 있으면 오류 화면으로 바꾸지 않는다. 다음 페이지 실패는 isFetchNextPageError로 알린다.
    throwOnError: (error, query) => {
      const hasLoadedClubs = query.state.data !== undefined;
      return !hasLoadedClubs && !isAuthError(error);
    },
  });

  const clubs = useMemo(
    () => (data ? data.pages.flatMap((page) => page.clubs) : []),
    [data],
  );

  return {
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
    refetch,
    clubs,
    isLoading,
  };
};
