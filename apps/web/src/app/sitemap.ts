import type { MetadataRoute } from 'next';
import { ROUTES } from '@/common/constants/routes';
import { SITE_URL } from '@/common/constants/seo';
import { getAllClubs } from '@/components/home/clubList/api/clubList';

export const revalidate = 3600;

const PUBLIC_ROUTES = [ROUTES.HOME, ROUTES.POPULAR, ROUTES.NOTICE, ROUTES.FAQ];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticEntries = PUBLIC_ROUTES.map((path) => ({ url: `${SITE_URL}${path}` }));

  try {
    const clubs = await getAllClubs();
    return [
      ...staticEntries,
      ...clubs.map(({ id }) => ({ url: `${SITE_URL}${ROUTES.CLUB_INFO(id)}` })),
    ];
  } catch (error) {
    // 빌드 중 API 장애로 배포가 막히지 않게 하고, 다음 재생성 때 동아리 URL을 채운다.
    console.error('사이트맵 동아리 목록 조회 실패:', error);
    return staticEntries;
  }
}
