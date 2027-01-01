import { style } from '@vanilla-extract/css';
import { BREAKPOINTS } from '@/common/constants/breakpoints';

export const wrapper = style({
  display: 'flex',
  gap: '24px',
  justifyContent: 'center',

  '@media': {
    [`screen and (max-width: ${BREAKPOINTS.largeDesktop}px)`]: {
      paddingLeft: '40px',
      paddingRight: '40px',
    },
    [`screen and (max-width: ${BREAKPOINTS.desktop}px)`]: {
      paddingLeft: '20px',
      paddingRight: '20px',
    },
  },
});

export const container = style({
  display: 'flex',
  gap: '24px',
  // maxWidth: '1392px',
  width: '1392px',
  '@media': {
    [`screen and (max-width: ${BREAKPOINTS.largeDesktop}px)`]: {
      width: '100%',
    },
  },
});

export const leftcontainer = style({
  maxWidth: '1038px',
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
  flexGrow: 1,
  '@media': {
    [`screen and (max-width: ${BREAKPOINTS.largeDesktop}px)`]: {
      maxWidth: '100%',
    },
    [`screen and (max-width: ${BREAKPOINTS.desktop}px)`]: {
      gap: '16px',
    },
  },
});

export const inlineSide = style({
  display: 'none',
  '@media': {
    [`screen and (max-width: ${BREAKPOINTS.largeDesktop}px)`]: {
      display: 'contents',
    },
  },
});

export const floatingSide = style({
  display: 'contents',
  '@media': {
    [`screen and (max-width: ${BREAKPOINTS.largeDesktop}px)`]: {
      display: 'none',
    },
  },
});
