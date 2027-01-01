import { revalidateClub } from './revalidateClub';

/**
 * 관리자 저장이 성공한 뒤 호출한다. 저장 자체는 이미 끝났으므로 실패해도 사용자 흐름을 막지 않는다.
 * 실패한 경우에는 상세 페이지의 재생성 주기가 지나면 반영된다.
 */
export const requestClubRevalidation = async (clubId: string) => {
  const accessToken = localStorage.getItem('admin_access_token');
  if (!accessToken) return;

  try {
    const revalidated = await revalidateClub(clubId, accessToken);
    if (!revalidated) console.warn('동아리 상세 페이지 즉시 갱신이 거절되었습니다.');
  } catch (error) {
    console.warn('동아리 상세 페이지 즉시 갱신에 실패했습니다.', error);
  }
};
