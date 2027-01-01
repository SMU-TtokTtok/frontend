import type { QueryClient } from '@tanstack/react-query';
import { clubInfoKey, clubKey } from '@/hooks/queries/key';

/** 관리자가 동아리를 바꾼 뒤, 같은 브라우저에 남아 있는 사용자 화면용 조회 결과를 무효화한다. */
export const invalidateClubQueries = (queryClient: QueryClient, clubId: string) => {
  queryClient.invalidateQueries({ queryKey: [clubInfoKey.clubInfo, clubId] });
  queryClient.invalidateQueries({ queryKey: [clubKey.allClubList] });
  queryClient.invalidateQueries({ queryKey: [clubKey.popularClubList] });
};
