import React from 'react';
import {
  Animated,
  StyleSheet,
  Text,
  View,
  useColorScheme,
  type ViewStyle,
} from 'react-native';
import { COLORS } from '../../theme/color';

// ─── BubbleCard ───────────────────────────────────────────────────────────────

interface BubbleCardProps {
  children: React.ReactNode;
  /** override card background, defaults to colors.primary */
  backgroundColor?: string;
  style?: ViewStyle;
}

export default function BubbleCard({ children, backgroundColor, style }: BubbleCardProps) {
  const scheme = useColorScheme();
  const colors = scheme === 'dark' ? COLORS.dark : COLORS.light;

  const cardBg = backgroundColor ?? colors.primary;

  // Bubble colours — slightly lighter/darker than card bg
  const bubbleColor =
    scheme === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.10)';

  return (
    <View style={[styles.card, { backgroundColor: cardBg }, style]}>
      {/* Bubble top-right */}
      <View style={[styles.bubble, styles.bubbleTopRight, { backgroundColor: bubbleColor }]} />
      {/* Bubble bottom-right (smaller) */}
      <View style={[styles.bubble, styles.bubbleBottomRight, { backgroundColor: bubbleColor }]} />

      {/* Content sits on top of bubbles */}
      <View style={styles.content}>{children}</View>
    </View>
  );
}

const BUBBLE_LG = 160;
const BUBBLE_SM = 110;

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  bubble: {
    position: 'absolute',
    borderRadius: 999,
  },
  bubbleTopRight: {
    width: BUBBLE_LG,
    height: BUBBLE_LG,
    top: -BUBBLE_LG * 0.3,
    right: -BUBBLE_LG * 0.2,
  },
  bubbleBottomRight: {
    width: BUBBLE_SM,
    height: BUBBLE_SM,
    bottom: -BUBBLE_SM * 0.3,
    right: BUBBLE_LG * 0.18,
  },
  content: {
    padding: 20,
  },
});