'use client';

import * as S from '@/components/clubInfo/index.css';
import BackButton from '@/components/clubInfo/BackButton';
import ClubProfile from '@/components/clubInfo/ClubProfile';
import ClubIntroduce from '@/components/clubInfo/ClubIntro';
import RightSide from '@/components/clubInfo/RightSide';
import { useClubInfo } from '@/hooks/useClubInfo';
import { useScrollTop } from '@/hooks/useScrollTop';

interface ClubInfoPageProps {
  clubId: string;
  sanitizedIntroHtml: string;
}

const ClubInfoPage = ({ clubId, sanitizedIntroHtml }: ClubInfoPageProps) => {
  const { data } = useClubInfo(clubId);

  useScrollTop();

  return (
    <div className={S.wrapper}>
      <div className={S.container}>
        <div className={S.leftcontainer}>
          <BackButton />
          <ClubProfile clubIntro={data} clubId={clubId} />
          {/* 서버는 화면 크기를 알 수 없으므로 두 위치에 모두 렌더링하고 CSS로 하나만 보여준다. */}
          <div className={S.inlineSide}>
            <RightSide clubIntro={data} clubId={clubId} />
          </div>
          <ClubIntroduce sanitizedIntroHtml={sanitizedIntroHtml} clubId={clubId} />
        </div>

        <div className={S.floatingSide}>
          <RightSide clubIntro={data} clubId={clubId} />
        </div>
      </div>
    </div>
  );
};

export default ClubInfoPage;
