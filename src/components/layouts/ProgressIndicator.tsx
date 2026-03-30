
import { StyleSheet, View } from "react-native";

interface ProgressBarProps {
  /** 0–1 */
  progress: number;
  /** bar track color, defaults to semi-white */
  trackColor?: string;
  /** filled bar color, defaults to white */
  fillColor?: string;
}

export function BubbleCardProgress({ progress, trackColor, fillColor }: ProgressBarProps) {
  const clamp = Math.min(1, Math.max(0, progress));
  return (
    <View style={[pbStyles.track, trackColor ? { backgroundColor: trackColor } : {}]}>
      <View
        style={[
          pbStyles.fill,
          {
            width: `${clamp * 100}%`,
            backgroundColor: fillColor ?? 'rgba(255,255,255,0.85)',
          },
        ]}
      />
    </View>
  );
}

const pbStyles = StyleSheet.create({
  track: {
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.22)',
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 2,
  },
});