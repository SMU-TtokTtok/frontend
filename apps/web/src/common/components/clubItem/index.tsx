'use client';
import { ClubItemInfo } from '@/common/model/club';
import * as S from './clubItem.css';
import Image from 'next/image';
import emptyStar from '@/assets/star.svg';
import ActiveStar from '@/assets/star_active.svg';
import RecruitStatus from './recruitStatus';
import { usePostFavorite } from '@/hooks/useFavoriteMutation';
import Link from 'next/link';
import { ROUTES } from '@/common/constants/routes';
import Tag from '@/common/ui/tag';
import { FILTER_CONFIG } from '@/common/constants';
import { useEffect, useState } from 'react';
interface ClubItemProps {
  clubData: ClubItemInfo;
  className?: string;
  onFavoriteResult: (favorited: boolean) => void;
}

function ClubItem({ clubData, className, onFavoriteResult }: ClubItemProps) {
  const { handlePostFavorite } = usePostFavorite((favorited) => {
    onFavoriteResult(favorited);
  });
  const [isBookmarked, setIsBookmarked] = useState<boolean>(clubData.bookmarked);

  useEffect(() => {
    setIsBookmarked(clubData.bookmarked);
  }, [clubData.bookmarked]);

  const toggleBookmark = () => {
    handlePostFavorite(
      { clubId: clubData.id },
      {
        onSuccess: () => {
          setIsBookmarked((prev) => !prev);
        },
      },
    );
  };

  const clubType = FILTER_CONFIG.type.find((value) => clubData.clubType === value.value)?.label;
  const clubCategory = FILTER_CONFIG.category.find(
    (value) => clubData.clubCategory === value.value,
  )?.label;

  return (
    <>
      <li className={`${S.container} ${className}`}>
        <div className={S.headerWrapper}>
          <p className={S.separation}>{clubType}</p>
          <Image
            src={isBookmarked ? ActiveStar : emptyStar}
            className={S.star}
            alt="즐겨찾기"
            onClick={toggleBookmark}
          />
        </div>
        <div className={S.content}>
          <div className={S.nameWrapper}>
            <Link href={ROUTES.CLUB_INFO(clubData.id)} prefetch={false} className={S.name}>
              {clubData.name}
            </Link>
            {clubData.isDeadlineImminent && (
              <Tag className={S.tagStyle} variant="red">
                마감임박
              </Tag>
            )}
          </div>
        </div>
        <div className={S.categoryWrapper}>
          <Tag key={clubData.clubCategory} className={S.tagStyle} variant="default">
            {clubCategory}
          </Tag>
          {clubData.customCategory && clubData.customCategory !== '커스텀 카테고리' && (
            <Tag key={clubData.customCategory} className={S.tagStyle} variant="default">
              {clubData.customCategory}
            </Tag>
          )}
          <span className={S.verticalLine} />
          <RecruitStatus isRecruiting={clubData.recruiting} />
        </div>
      </li>
    </>
  );
}

export default ClubItem;
