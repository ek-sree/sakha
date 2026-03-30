import React from 'react';
import { View, useColorScheme, StyleSheet, Dimensions } from 'react-native';
import { COLORS } from '../../theme/color';

const { width, height } = Dimensions.get('window');
const CIRCLE_SIZE = width * 0.72;

interface SurfaceCardProps {
  children?: React.ReactNode;
}

/**
 * Reusable card component with a transparent background.
 */
export default function SurfaceCardComponent({ children }: SurfaceCardProps) {
  const scheme = useColorScheme();
  const colors = scheme === 'dark' ? COLORS.dark : COLORS.light;
const styles = createStyles(colors);


  return (
    <View style={styles.surfaceCard}>
      {children}
    </View>
  );
}

const createStyles = (colors: any) =>
StyleSheet.create({
  surfaceCard: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 18,
        backgroundColor: colors.transparentCard,
        borderRadius: 14,
        padding: 24,
    },
});
