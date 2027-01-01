import { mainClient } from '@/common/apis/ttockTtockClient';
import { GetOptions } from '@/common/apis/apiClient';
import { API } from '@/common/constants/endpoints';
import { Clubs } from '@/common/model/clubInfinite';

export interface FavoriteResponse {
  clubId: string;
  favorited: boolean;
  message: string;
}

export const getPopularList = async (options?: GetOptions) => {
  const data = await mainClient.get<Clubs>(`${API.USER.POPULAR_CLUBS}`, options);

  return data;
};

export const postFavorite = async (clubId: string) => {
  const data = await mainClient.post<FavoriteResponse>(
    `${API.USER.FAVORITES_TOGGLE(clubId)}`,
    {},
  );

  return data;
};
