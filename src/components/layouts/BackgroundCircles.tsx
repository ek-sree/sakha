import React from 'react';
import { View, useColorScheme, StyleSheet, Dimensions } from 'react-native';
import { COLORS } from '../../theme/color';

const { width, height } = Dimensions.get('window');
const CIRCLE_SIZE = width * 0.72;

interface BackgroundCirclesProps {
  children?: React.ReactNode;
}

/**
 * Reusable full-screen background with two decorative blurred circles
 * – top-right and bottom-left – matching the Sakha brand language.
 */
export default function BackgroundCircles({ children }: BackgroundCirclesProps) {
  const scheme = useColorScheme();
  const colors = scheme === 'dark' ? COLORS.dark : COLORS.light;

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      {/* Top-right circle */}
      <View
        style={[
          styles.circle,
          styles.circleTopRight,
          { backgroundColor: colors.circle },
        ]}
      />
      {/* Bottom-left circle */}
      <View
        style={[
          styles.circle,
          styles.circleBottomLeft,
          { backgroundColor: colors.circle },
        ]}
      />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  circle: {
    position: 'absolute',
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    borderRadius: CIRCLE_SIZE / 2,
    opacity: 0.85,
  },
  circleTopRight: {
    top: -CIRCLE_SIZE * 0.36,
    right: -CIRCLE_SIZE * 0.28,
  },
  circleBottomLeft: {
    bottom: -CIRCLE_SIZE * 0.42,
    left: -CIRCLE_SIZE * 0.28,
  },
});
