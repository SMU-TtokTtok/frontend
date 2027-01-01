import { adminClient } from '@/common/apis/ttockTtockClient';
import { GetOptions } from '@/common/apis/apiClient';
import { AdminClubIntro } from '@/common/model/clubIntro';

export const getAdminClubInfo = async (clubId: string, options?: GetOptions) => {
  const data = await adminClient.get<AdminClubIntro>(`/clubs/${clubId}/content`, options);

  return data;
};
