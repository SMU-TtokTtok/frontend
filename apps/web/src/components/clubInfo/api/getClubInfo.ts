import { CustomHttpError } from '@/common/apis/apiClient';
import { mainClient } from '@/common/apis/ttockTtockClient';
import { HTTP_STATUS } from '@/common/constants/httpStatus';
import { UserClubIntro } from '@/common/model/clubIntro';

export const getClubInfo = async (clubId: string) => {
  const data = await mainClient.get<UserClubIntro>(`/api/clubs/${clubId}/content`);

  return data;
};

/** 동아리가 없으면 null을 반환하고, 그 밖의 실패는 그대로 던진다. */
export const findClubInfo = async (clubId: string): Promise<UserClubIntro | null> => {
  try {
    return await getClubInfo(clubId);
  } catch (error) {
    const isMissingClub =
      error instanceof CustomHttpError && error.status === HTTP_STATUS.NOT_FOUND;
    if (isMissingClub) return null;

    throw error;
  }
};
