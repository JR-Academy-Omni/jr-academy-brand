// Values mirror jr-academy-brand/tokens/jr-craft.css (--jc-*). Remotion renders inline
// styles, so each constant names the token it copies; change the token file first.
import {loadFont as loadBricolage} from '@remotion/google-fonts/BricolageGrotesque';
import {loadFont as loadDmSans} from '@remotion/google-fonts/DMSans';
import {loadFont as loadMono} from '@remotion/google-fonts/JetBrainsMono';
import type {Accent} from './types';

export const T = {
  canvas: '#fffef7', // --jc-canvas
  pure: '#ffffff', // --jc-canvas-pure
  surface: '#fff8ee', // --jc-surface
  hairline: '#efe8da', // --jc-hairline
  ink: '#1f1b2d', // --jc-ink
  inkSoft: '#3d3851', // --jc-ink-soft
  slate: '#6b6478', // --jc-slate
  night: '#17142a', // --jc-night
  night2: '#221e38', // --jc-night-2
  nightLine: '#37314f', // --jc-night-line
  onNight: '#f4f1fb', // --jc-on-night
  onNightMuted: '#b5aecb', // --jc-on-night-muted
  danger: '#c63d29', // --jc-danger
} as const;

export const FILL: Record<Accent, string> = {
  coral: '#ff7a66', // --jc-coral
  sky: '#5daeff', // --jc-sky
  mint: '#3dd9a9', // --jc-mint
  sunshine: '#ffd43b', // --jc-sunshine
  bubblegum: '#ff6ba9', // --jc-bubblegum
};
export const DEEP: Record<Accent, string> = {
  coral: '#c63d29', // --jc-coral-deep
  sky: '#2563d6', // --jc-sky-deep
  mint: '#0f7a57', // --jc-mint-deep
  sunshine: '#8a5f00', // --jc-sunshine-deep
  bubblegum: '#c2185b', // --jc-bubblegum-deep
};
export const WASH: Record<Accent, string> = {
  coral: '#ffefe9', // --jc-wash-coral
  sky: '#e8f2ff', // --jc-wash-sky
  mint: '#dcf6ec', // --jc-wash-mint
  sunshine: '#fff7d6', // --jc-wash-sunshine
  bubblegum: '#ffeaf3', // --jc-wash-bubblegum
};
export const GRAD: Record<Accent, string> = {
  coral: 'linear-gradient(135deg, #ff9a80 0%, #ff5b7e 100%)', // --jc-grad-coral
  sky: 'linear-gradient(135deg, #7fc2ff 0%, #3d8fff 100%)', // --jc-grad-sky
  mint: 'linear-gradient(135deg, #6be7bf 0%, #1fc692 100%)', // --jc-grad-mint
  sunshine: 'linear-gradient(135deg, #ffe26b 0%, #ffb638 100%)', // --jc-grad-sunshine
  bubblegum: 'linear-gradient(135deg, #ff8fbe 0%, #ff4f8f 100%)', // --jc-grad-bubblegum
};
export const GLOW: Record<Accent, string> = {
  coral: '0 16px 40px -8px rgba(255, 122, 102, 0.40)', // --jc-shadow-coral
  sky: '0 16px 40px -8px rgba(93, 174, 255, 0.40)', // --jc-shadow-sky
  mint: '0 16px 40px -8px rgba(61, 217, 169, 0.40)', // --jc-shadow-mint
  sunshine: '0 16px 40px -8px rgba(255, 212, 59, 0.45)', // --jc-shadow-sunshine
  bubblegum: '0 16px 40px -8px rgba(255, 107, 169, 0.40)', // --jc-shadow-bubblegum
};
export const SHADOW_CARD = '0 8px 24px -6px rgba(31, 27, 45, 0.10)'; // --jc-shadow-card
export const SHADOW_POP = '0 20px 48px -12px rgba(31, 27, 45, 0.22)'; // --jc-shadow-pop
export const DOTS = 'radial-gradient(rgba(31, 27, 45, 0.10) 1px, transparent 1.2px) 0 0 / 20px 20px'; // --jc-dot-grid
export const DOTS_NIGHT = 'radial-gradient(rgba(244, 241, 251, 0.10) 1px, transparent 1.2px) 0 0 / 20px 20px'; // --jc-dot-grid-night
export const R = {tile: 20, card: 24, feature: 32, program: 40, pill: 9999}; // --jc-r-*

const {fontFamily: bricolage} = loadBricolage('normal', {weights: ['700', '800'], subsets: ['latin']});
const {fontFamily: dmSans} = loadDmSans('normal', {weights: ['500', '700'], subsets: ['latin']});
const {fontFamily: mono} = loadMono('normal', {weights: ['500', '700'], subsets: ['latin']});

// --jc-font-heading / --jc-font-body: brand Latin face, then a CJK system face.
const CJK = '"PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif';
export const FONT_HEAD = `${bricolage}, ${CJK}`;
export const FONT_BODY = `${dmSans}, ${CJK}`;
export const FONT_MONO = `${mono}, ui-monospace, monospace`; // Latin and digits only

export const FPS = 30;
export const W = 1080;
export const H = 1920;
// Vertical layout: header, scene headline, visual stage, subtitles above platform UI.
export const STAGE = {top: 440, bottom: 1310, left: 52, right: 1028};
export const CAPTION_BOTTOM = 300;
