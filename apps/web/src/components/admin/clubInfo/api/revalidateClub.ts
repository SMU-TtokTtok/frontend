'use server';

import { revalidatePath } from 'next/cache';
import { ROUTES } from '@/common/constants/routes';
import { getAdminClubInfo } from './getClubInfo';

const UUID_PATTERN = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

/** 관리자 API가 토큰을 받아들이면 해당 동아리의 관리 권한이 있다고 본다. */
const hasClubAdminAccess = async (clubId: string, accessToken: string) => {
  try {
    await getAdminClubInfo(clubId, {
      headers: { Authorization: `Bearer ${accessToken}` },
      cache: 'no-store',
    });
    return true;
  } catch {
    return false;
  }
};

/**
 * 동아리 상세의 정적 페이지와 메인 목록을 즉시 갱신하고, 갱신 여부를 반환한다.
 * 서버 액션은 외부에서도 호출할 수 있으므로 인자 형식과 관리자 권한을 직접 검증한다.
 */
export async function revalidateClub(clubId: string, accessToken: string): Promise<boolean> {
  const isValidRequest =
    typeof clubId === 'string' &&
    UUID_PATTERN.test(clubId) &&
    typeof accessToken === 'string' &&
    accessToken.length > 0;

  if (!isValidRequest || !(await hasClubAdminAccess(clubId, accessToken))) return false;

  revalidatePath(ROUTES.CLUB_INFO(clubId));
  revalidatePath(ROUTES.HOME); // 메인 목록의 60초 캐시도 함께 비운다
  return true;
}
