import type { QueryClient, QueryKey } from '@tanstack/react-query';

/**
 * 서버에서 조회한 데이터를 '이미 오래된' 상태로 넣는다.
 * HTML에는 데이터가 담기고, 브라우저는 마운트 즉시 다시 조회해 즐겨찾기 같은 사용자별 값을 반영한다.
 */
export const setStaleQueryData = <T>(queryClient: QueryClient, queryKey: QueryKey, data: T) =>
  queryClient.setQueryData<T>(queryKey, data, { updatedAt: 0 });
