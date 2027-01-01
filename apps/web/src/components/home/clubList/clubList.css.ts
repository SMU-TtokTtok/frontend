import { BREAKPOINTS } from '@/common/constants/breakpoints';
import { vars } from '@/common/styles/theme.css';
import { style } from '@vanilla-extract/css';

export const container = style({
  width: '100%',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  '@media': {
    [`screen and (max-width: ${BREAKPOINTS.largeDesktop}px)`]: {
      padding: '0 20px',
    },
  },
});
export const innerWrapper = style({
  display: 'grid',
  width: '100%',
  maxWidth: '1392px',
  marginTop: '0.722rem',
  marginBottom: '8.222rem',
  gap: '12px',

  gridTemplateColumns: 'repeat(4, 1fr)',

  '@media': {
    [`screen and (max-width: ${BREAKPOINTS.largeDesktop}px)`]: {
      gridTemplateColumns: 'repeat(3, 1fr)',
    },
    [`screen and (max-width: ${BREAKPOINTS.desktop}px)`]: {
      gridTemplateColumns: 'repeat(2, 1fr)',
    },
    [`screen and (max-width: ${BREAKPOINTS.tablet}px)`]: {
      gridTemplateColumns: '1fr',
      gap: '14px',
      marginTop: '8px',
      marginBottom: '3.222rem',
    },
  },
});

export const cardStyle = style({
  width: '100%',
});

export const emptyText = style({
  fontSize: vars.fonts.title3,
  fontWeight: 500,
  color: vars.colors.surface.outline,
  marginTop: '20px',
  minHeight: '150px',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
});

export const retryContainer = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '12px',
  paddingBottom: '40px',
  fontSize: vars.fonts.body1,
  color: vars.colors.surface.outline,
});

export const retryButton = style({
  padding: '10px 20px',
  borderRadius: '8px',
});
