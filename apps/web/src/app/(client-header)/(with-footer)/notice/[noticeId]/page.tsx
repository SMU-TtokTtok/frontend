import type { Metadata } from 'next';
import { ROUTES } from '@/common/constants/routes';
import { getNoticeDetail } from '@/components/notice/api/getNoticeDetail';
import NoticeDetail from '@/components/notice/detail';

interface NoticeDetailPageProps {
  params: Promise<{
    noticeId: string;
  }>;
}

export async function generateMetadata({ params }: NoticeDetailPageProps): Promise<Metadata> {
  const { noticeId } = await params;

  try {
    const notice = await getNoticeDetail({ noticeId });

    return {
      title: notice.title,
      description: notice.content,
      alternates: { canonical: ROUTES.NOTICE_DETAIL(noticeId) },
    };
  } catch {
    return {
      title: '공지사항 상세',
      description: '똑똑 서비스 공지사항 상세 내용을 확인하세요.',
    };
  }
}

export default async function NoticeDetailPage({ params }: NoticeDetailPageProps) {
  const { noticeId } = await params;

  return <NoticeDetail noticeId={noticeId} />;
}
