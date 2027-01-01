'use client';

import { useState } from 'react';
import * as S from './clubIntro.css';
import Button from '@/common/ui/button/index';
import BoardFeed from '@/components/clubInfo/boardFeed';
import './editor.css';

type ClubIntroTab = 'INTRO' | 'FEED';

interface ClubIntroProps {
  /** 서버에서 정제를 마친 HTML. 정제하지 않은 값을 넘기면 안 된다. */
  sanitizedIntroHtml: string;
  clubId: string;
}

const ClubIntro = ({ sanitizedIntroHtml, clubId }: ClubIntroProps) => {
  const [activeTab, setActiveTab] = useState<ClubIntroTab>('INTRO');

  return (
    <div className={S.container}>
      <div className={S.headerContainer}>
        <Button
          variant="secondary"
          className={activeTab === 'INTRO' ? S.headerItem1 : S.headerItem2}
          onClick={() => setActiveTab('INTRO')}
        >
          동아리 소개
        </Button>
        <Button
          variant="secondary"
          className={activeTab === 'FEED' ? S.headerItem1 : S.headerItem2}
          onClick={() => setActiveTab('FEED')}
        >
          활동
        </Button>
      </div>

      {activeTab === 'INTRO' ? (
        <div className="content-container" dangerouslySetInnerHTML={{ __html: sanitizedIntroHtml }} />
      ) : (
        <BoardFeed clubId={clubId} />
      )}
    </div>
  );
};

export default ClubIntro;
