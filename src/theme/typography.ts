import { StyleSheet } from 'react-native';

export const FONTS = {
  serif:       'PlayfairDisplay-Regular',
  serifBold:   'PlayfairDisplay-Bold',
  sans:        'Inter18pt-Regular',
  sansMedium:  'Inter18pt-Medium',
  sansBold:    'Inter18pt-Bold',
} as const;

export const FONT_SIZE = {
  xs:   10,
  sm:   12,
  md:   14,
  base: 16,
  lg:   18,
  xl:   22,
  '2xl': 28,
  '3xl': 36,
  '4xl': 46,
} as const;

export const LETTER_SPACING = {
  tight:   -0.5,
  normal:  0,
  wide:    2,
  widest:  6,    // for 'SAKHA' heading
  ultra:   12,
} as const;

export const LINE_HEIGHT = {
  tight:   16,
  snug:   20,
  normal: 24,
  relaxed:30,
} as const;

export const typography = StyleSheet.create({
  // Hero title — e.g. "SAKHA"
  heroTitle: {
    fontFamily:     FONTS.serif,
    fontSize:       FONT_SIZE['4xl'],
    letterSpacing:  LETTER_SPACING.ultra,
    lineHeight:     52,
    textTransform:  'uppercase',
  },
  // Section heading
  heading: {
    fontFamily: FONTS.serifBold,
    fontSize:   FONT_SIZE['2xl'],
    letterSpacing: LETTER_SPACING.wide,
  },
  // Body / subtitle
  body: {
    fontFamily: FONTS.sans,
    fontSize:   FONT_SIZE.base,
    letterSpacing: LETTER_SPACING.wide,
  },
  name: {
    fontFamily: FONTS.sansMedium,
    fontSize:   FONT_SIZE.base,
    letterSpacing: LETTER_SPACING.normal,
  },
  // Button label
  button: {
    fontFamily: FONTS.sansMedium,
    fontSize:   FONT_SIZE.base,
    letterSpacing: LETTER_SPACING.normal,
  },
  // Caption / small link
  caption: {
    fontFamily: FONTS.sans,
    fontSize:   FONT_SIZE.sm,
    letterSpacing: LETTER_SPACING.normal,
  },
  // Caption / medium link
  captionMedium: {
    fontFamily: FONTS.sans,
    fontSize:   FONT_SIZE.md,
    letterSpacing: LETTER_SPACING.normal,
    lineHeight: LINE_HEIGHT.normal,
  },
  // Bold caption / medium link
  captionMediumBold: {
    fontFamily: FONTS.sansBold,
    fontSize:   FONT_SIZE.lg,
    letterSpacing: LETTER_SPACING.normal,
    lineHeight: LINE_HEIGHT.normal,
  },
});
