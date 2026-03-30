import React from 'react';
import { StyleSheet, Text, useColorScheme, View } from 'react-native';
import { COLORS } from '../../../../theme/color';
import { typography } from '../../../../theme/typography';
import BubbleCard from '../../../../components/layouts/BubbleCard';
import { BubbleCardProgress } from '../../../../components/layouts/ProgressIndicator';

interface OverViewCardProps {
  groupCount?: number;
  tasksPending?: number;
  /** 0–1 */
  progress?: number;
  label?: string;
}

export default function OverViewCard({
  groupCount = 4,
  tasksPending = 7,
  progress = 0.45,
}: OverViewCardProps) {
  const schema = useColorScheme();
  const colors = schema === 'dark' ? COLORS.dark : COLORS.light;
  const styles = createStyles(colors);

  return (
    <View style={styles.wrapper}>
      <BubbleCard style={styles.card}>

        {/* Title */}
        <Text style={[styles.title]}>
          Your Groups{'\n'}Overview
        </Text>

        {/* Subtitle */}
        <Text style={[styles.subtitle]}>
          {groupCount} groups · {tasksPending} tasks pending
        </Text>

        {/* Progress bar */}
        <View style={styles.progressWrap}>
          <BubbleCardProgress progress={progress} />
        </View>
      </BubbleCard>
    </View>
  );
}

const createStyles = (colors: any) => StyleSheet.create({
  wrapper: {
    marginTop: 24,
    marginHorizontal: 20,
  },
  card: {
    // no extra style needed — BubbleCard handles bg + bubbles
  },
  label: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.5,
    lineHeight: 34,
    marginBottom: 10,
    color: colors.buttonText
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '400',
    marginBottom: 16,
    color: colors.circle
  },
  progressWrap: {
    marginTop: 4,
  },
});