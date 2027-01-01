import { BREAKPOINTS } from '@/common/constants/breakpoints';
import { vars } from '@/common/styles/theme.css';
import { style } from '@vanilla-extract/css';

export const container = style({
  position: 'relative',
  isolation: 'isolate', // 카드 안의 zIndex가 헤더 같은 바깥 요소와 겹치지 않게 한다
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'start',
  alignItems: 'start',
  minWidth: '16.666rem',
  maxWidth: '41rem',
  width: '100%',
  backgroundColor: vars.colors.surface.bright,
  padding: '16px',
  cursor: 'pointer',
  borderRadius: '8px',
});

export const content = style({
  padding: ' 0px 4px',
  maxWidth: '100%',
});
export const separation = style({
  fontSize: vars.fonts.body2,
  fontWeight: '500',
  color: vars.colors.surface.outline,
  marginBottom: '2px',
  '@media': {
    [`screen and (max-width: ${BREAKPOINTS.tablet}px)`]: {
      fontSize: vars.fonts.m_body1,
    },
  },
});

export const headerWrapper = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  width: '100%',
  marginBottom: '2px',
  padding: '0 4px',
});
export const star = style({
  position: 'relative',
  zIndex: 1, // 카드 전체를 덮는 링크보다 위에서 클릭을 받는다
  display: 'block',
  width: '1.111rem',
  height: '1.06rem',
  cursor: 'pointer',
});

export const name = style({
  fontSize: vars.fonts.title4,
  fontWeight: '600',
  color: vars.colors.surface.on_surf,
  display: 'inline-block',
  maxWidth: '280px',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  // 링크 영역을 카드 전체로 넓힌다. 기준은 container의 position: relative
  selectors: {
    '&::after': {
      content: '',
      position: 'absolute',
      inset: 0,
      borderRadius: '8px',
    },
    '&:focus-visible': {
      outline: 'none',
    },
    '&:focus-visible::after': {
      outline: `2px solid ${vars.colors.primary.default}`,
    },
  },
  '@media': {
    [`screen and (max-width: ${BREAKPOINTS.tablet}px)`]: {
      fontSize: vars.fonts.m_title3,
    },
  },
});

export const categoryWrapper = style({
  display: 'flex',
  justifyContent: 'start',
  alignItems: 'center',
  marginTop: '10px',
  gap: '8px',
  '@media': {
    [`screen and (max-width: ${BREAKPOINTS.tablet}px)`]: {
      marginTop: '16px',
    },
  },
});
export const tagStyle = style({
  borderRadius: '5.555rem',
  padding: '0.22rem 0.67rem',
  fontSize: vars.fonts.body3,
  '@media': {
    [`screen and (max-width: ${BREAKPOINTS.tablet}px)`]: {
      fontSize: vars.fonts.m_body2,
    },
  },
});

export const verticalLine = style({
  width: '1px',
  height: '1.333rem',
  backgroundColor: vars.colors.surface.cont_2,
});

export const nameWrapper = style({
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
  marginBottom: '5px',
  maxWidth: '100%',
  '@media': {
    [`screen and (max-width: ${BREAKPOINTS.tablet}px)`]: {
      marginBottom: '0px',
    },
  },
});

export const deadlineImminent = style({
  fontSize: vars.fonts.body3,
  fontWeight: '500',
  color: vars.colors.surface.outline,
});
