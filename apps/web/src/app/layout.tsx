import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import '../common/styles/reset.css';
// import { MSWProvider } from '@/mocks/mswProvider';
import QueryProvider from './queryProvider';
import GoogleAnalytics from '@/components/googleAnalytics';
import FCMProvider from '@/fcm/FCMProvider';
import { SITE_URL } from '@/common/constants/seo';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: '상명대 동아리 모집·정보 | 똑똑',
    template: '%s | 똑똑',
  },
  description:
    '상명대 동아리 정보와 모집 소식을 한곳에서 확인하세요. 중앙동아리, 연합동아리, 과동아리 소개부터 지원까지 똑똑에서 할 수 있습니다.',
  keywords: '똑똑, 상명대, 상명대학교, 상명대 동아리, 동아리 모집',
  manifest: '/manifest.json',

  openGraph: {
    siteName: '똑똑',
    url: SITE_URL,
    images: [
      {
        url: '/mainlogo.png',
        alt: '똑똑 - 상명대학교 동아리 리쿠르팅 서비스',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'ko',
    type: 'website',
  },
  icons: {
    icon: '/mainlogo_blue.svg',
    apple: '/mainlogo_blue.svg',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

const pretendard = localFont({
  src: '../fonts/PretendardVariable.woff2',
  display: 'swap',
  weight: '45 920',
  variable: '--font-pretendard',
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS;
  return (
    <html lang="ko" className={`${pretendard.variable}`}>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#000000" />
      </head>
      <body>
        {/* <MSWProvider>
          <QueryProvider>
            {children}
            {gaId && <GoogleAnalytics gaId={gaId} />}
            <FCMProvider />
          </QueryProvider>
        </MSWProvider> */}

        <QueryProvider>
          {children}
          {gaId && <GoogleAnalytics gaId={gaId} />}
          <FCMProvider />
        </QueryProvider>
      </body>
    </html>
  );
}
