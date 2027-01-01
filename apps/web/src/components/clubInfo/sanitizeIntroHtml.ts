import 'server-only';
import sanitizeHtml from 'sanitize-html';

const ALLOWED_TAGS = [
  'p', 'br', 'strong', 'em', 'u', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  'ul', 'ol', 'li', 'blockquote', 'code', 'pre', 'a', 'img',
  'table', 'thead', 'tbody', 'tr', 'th', 'td',
];

const ALLOWED_ATTRIBUTES = ['href', 'src', 'alt', 'title', 'class', 'style'];

/** 관리자가 작성한 소개 HTML에서 스크립트 등 위험한 코드를 제거한다. */
export const sanitizeIntroHtml = (html: string) =>
  sanitizeHtml(html, {
    allowedTags: ALLOWED_TAGS,
    allowedAttributes: { '*': ALLOWED_ATTRIBUTES },
    allowedSchemes: ['http', 'https', 'ftp', 'mailto', 'tel', 'callto', 'sms', 'cid', 'xmpp'],
    // 에디터에 붙여 넣은 이미지는 data: 주소로 저장될 수 있다.
    allowedSchemesByTag: { img: ['http', 'https', 'cid', 'data'] },
  });
