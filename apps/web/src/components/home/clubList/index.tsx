'use client';
import { useClubsInfinite } from '@/hooks/useClubsInfinite';
import * as S from './clubList.css';
import ClubItem from '@/common/components/clubItem';
import ClubItemSkeleton from '@/common/components/clubItem/ClubItemSkeleton';
import { SearchQueryReturn } from '@/hooks/useSearchQuery';
import { useInView } from 'react-intersection-observer';
import { useEffect, useState } from 'react';
import Button from '@/common/ui/button';
import Empty from '@/common/components/empty';
import { useModal } from '@/hooks/useModal';
import ConfirmModal from '@/common/components/confirmModal';
interface ClubListProps {
  selectedOptions: SearchQueryReturn;
}

function ClubList({ selectedOptions }: ClubListProps) {
  const {
    clubs,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
    isLoading,
  } = useClubsInfinite({ selectedOptions });
  const isEmpty = clubs.length === 0;
  const shouldShowRetry = isFetchNextPageError && !isFetchingNextPage;
  const { ref, inView } = useInView();
  const { isOpen, handleModalClose, handleModalOpen } = useModal();
  const [favoriteModalMessage, setFavoriteModalMessage] = useState('');

  const handleFavoriteResult = (favorited: boolean) => {
    setFavoriteModalMessage(
      favorited ? '즐겨찾기에 추가했어요.' : '즐겨찾기를 취소했어요.',
    );
    handleModalOpen();
  };

  useEffect(() => {
    // 실패한 뒤에는 요청을 반복하지 않고 사용자의 재시도를 기다린다.
    if (inView && hasNextPage && !isFetchingNextPage && !isFetchNextPageError) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, isFetchingNextPage, isFetchNextPageError, fetchNextPage]);

  if (isLoading) {
    return (
      <div className={S.container} aria-busy="true" aria-label="동아리 목록을 불러오는 중입니다">
        <ul className={S.innerWrapper}>
          {Array.from({ length: 8 }).map((_, index) => (
            <ClubItemSkeleton key={index} className={S.cardStyle} />
          ))}
        </ul>
      </div>
    );
  }

  return (
    <>
      <div className={S.container}>
        {!isEmpty && (
          <ul className={S.innerWrapper}>
            {clubs &&
              clubs.map((club, index) => (
                <ClubItem
                  key={index}
                  className={S.cardStyle}
                  clubData={club}
                  onFavoriteResult={handleFavoriteResult}
                />
              ))}
          </ul>
        )}
        {isEmpty && <Empty className={S.emptyText}>동아리 목록이 없습니다</Empty>}
        <div ref={ref} />
        {isFetchingNextPage && (
          <ul className={S.innerWrapper} aria-hidden="true">
            {Array.from({ length: 4 }).map((_, index) => (
              <ClubItemSkeleton key={index} className={S.cardStyle} />
            ))}
          </ul>
        )}
        <ConfirmModal isOpen={isOpen} onClose={handleModalClose}>
          {favoriteModalMessage}
        </ConfirmModal>
      </div>
      {shouldShowRetry && (
        <div className={S.retryContainer} role="alert">
          <p>동아리를 더 불러오지 못했어요.</p>
          <Button variant="primary" className={S.retryButton} onClick={() => fetchNextPage()}>
            다시 시도
          </Button>
        </div>
      )}
    </>
  );
}

export default ClubList;
