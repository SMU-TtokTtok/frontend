import { mainClient } from '@/common/apis/ttockTtockClient';
import { GetOptions } from '@/common/apis/apiClient';
import { API } from '@/common/constants/endpoints';
import { ClubItemInfo } from '@/common/model/club';
import { Clubs } from '@/common/model/clubInfinite';
import type { SearchQueryReturn } from '@/hooks/useSearchQuery';
export type recruiting = 'null' | 'true' | 'false';
export type sortType = 'null' | 'CENTRAL' | 'UNION' | 'DEPARTMENT';
export type sort = 'latest' | 'popular' | 'member_count';
export type category =
  | 'null'
  | 'ARTS'
  | 'ACADEMIC'
  | 'CULTURE'
  | 'SPORTS'
  | 'VOLUNTEER'
  | 'RELIGION'
  | 'ETC';
export type grades = 'FIRST_GRADE' | 'SECOND_GRADE' | 'THIRD_GRADE' | 'FOURTH_GRADE';
export type clubUniv = 'GLOBAL_AREA' | 'DESIGN' | 'ENGINEERING' | 'CONVERGENCE_TECHNOLOGY' | 'ARTS';
export type GetClubListParams = {
  category?: category;
  type?: sortType;
  grades?: grades[];
  recruiting?: recruiting;
  clubUniv?: clubUniv;
  sort?: sort;
  size?: number;
  cursor?: string;
};

export const CLUB_PAGE_SIZE = 100;

/** 화면의 필터 선택값을 목록 조회 조건으로 바꾼다. 서버와 브라우저가 같은 조건으로 조회하도록 함께 쓴다. */
export const toClubListParams = (
  selectedOptions: SearchQueryReturn,
  cursor?: string,
): GetClubListParams => ({
  category: selectedOptions.category as category,
  recruiting: selectedOptions.recruiting as recruiting,
  type: selectedOptions.type as sortType,
  sort: selectedOptions.sort as sort,
  grades: selectedOptions.grades ? [selectedOptions.grades as grades] : undefined,
  clubUniv: selectedOptions.clubUniv as clubUniv,
  size: CLUB_PAGE_SIZE,
  cursor,
});

export const getClubList = async (params: GetClubListParams, options?: GetOptions) => {
  const queryParams = new URLSearchParams();

  if (params.category) queryParams.append('category', params.category);
  if (params.type) queryParams.append('type', params.type);
  if (params.clubUniv) queryParams.append('clubUniv', params.clubUniv);
  if (params.grades && params.grades.length > 0)
    queryParams.append('grades', params.grades.join(','));
  if (params.recruiting) queryParams.append('recruiting', params.recruiting);
  if (params.sort) queryParams.append('sort', params.sort);
  if (params.size !== undefined) queryParams.append('size', String(params.size));
  if (params.cursor) queryParams.append('cursor', params.cursor);

  const data = await mainClient.get<Clubs>(
    `${API.USER.CLUBS}?${queryParams.toString()}`,
    options,
  );
  return data;
};

/** 모든 페이지를 순회해 전체 동아리를 가져온다. */
export const getAllClubs = async (): Promise<ClubItemInfo[]> => {
  const clubs: ClubItemInfo[] = [];
  let cursor: string | undefined;

  do {
    const page = await getClubList({ sort: 'latest', size: CLUB_PAGE_SIZE, cursor });
    clubs.push(...page.clubs);
    cursor = page.hasNext ? (page.nextCursor ?? undefined) : undefined;
  } while (cursor);

  return clubs;
};
