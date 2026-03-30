import Ionicons from "@react-native-vector-icons/ionicons";
import { Text, View } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { typography } from "../../theme/typography";

export default function SwipeableGroupCard({
  item,
  colors,
  styles,
  onDelete,
  onPress,
  startIcon = "people",
  actionIcon = "trash",
}: {
  item: IGroupCardData;
  colors: any;
  styles: any;
  onDelete?: (id: string) => void;
  onPress?: () => void;
  startIcon?: React.ComponentProps<typeof Ionicons>["name"];
  actionIcon?: React.ComponentProps<typeof Ionicons>["name"];
}) {
  const translateX = useSharedValue(0);
  const actionButtonOpacity = useSharedValue(0);
  const cardHeight = useSharedValue<number | undefined>(undefined);
  const heightAnimated = useSharedValue(1);
  const opacityAnimated = useSharedValue(1);
  const scale = useSharedValue(1);

  // ✅ Track whether the user actually swiped (UI thread, no re-render)
  const hasSwiped = useSharedValue(false);

  const triggerDelete = () => {
    if (onDelete) onDelete(item.id);
  };

  const triggerPress = () => {
    if (onPress) onPress();
  };

  const panGesture = Gesture.Pan()
    .activeOffsetX([-10, 10])
    .onStart(() => {
      // Reset swipe flag at the start of every gesture
      hasSwiped.value = false;
    })
    .onUpdate((e) => {
      if (e.translationX < 0) {
        hasSwiped.value = true; // Mark as a real swipe
        translateX.value = e.translationX;
        actionButtonOpacity.value = withSpring(1, { duration: 2000 });
      }
    })
    .onEnd(() => {
      if (translateX.value < -120) {
        // Step 1: Slide card fully off screen
        translateX.value = withSpring(-500, {}, () => {
          // Step 2: Collapse height + fade out simultaneously
          heightAnimated.value = withTiming(0, { duration: 300 });
          opacityAnimated.value = withTiming(
            0,
            { duration: 250 },
            (finished) => {
              if (finished) {
                runOnJS(triggerDelete)(); // Step 3: Remove from list AFTER animation
              }
            }
          );
        });
      } else {
        translateX.value = withSpring(0);
        actionButtonOpacity.value = withSpring(0);
      }
    });

  const tapGesture = Gesture.Tap()
    .onBegin(() => {
      // Scale up on press begin (replaces onPressIn)
      scale.value = withSpring(1.03, { damping: 12, stiffness: 150 });
    })
    .onFinalize((_, success) => {
      // Always reset scale whether tap succeeded or was cancelled
      scale.value = withSpring(1, { damping: 12, stiffness: 150 });

      // Only navigate if tap succeeded AND user didn't swipe
      if (success && !hasSwiped.value) {
        runOnJS(triggerPress)();
      }
    });

  // ✅ Simultaneous: both gestures run together, neither blocks the other
  const composedGesture = Gesture.Simultaneous(panGesture, tapGesture);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }, { scale: scale.value }],
  }));

  const actionIconAnimatedStyle = useAnimatedStyle(() => ({
    opacity: actionButtonOpacity.value,
  }));

  const wrapperAnimatedStyle = useAnimatedStyle(() => ({
    height:
      cardHeight.value !== undefined
        ? cardHeight.value * heightAnimated.value
        : undefined,
    opacity: opacityAnimated.value,
    overflow: "hidden",
    marginTop: 18 * heightAnimated.value,
  }));

  return (
    <GestureDetector gesture={composedGesture}>
      <Animated.View
        style={[{ width: "90%", alignSelf: "center" }, wrapperAnimatedStyle]}
        onLayout={(e) => {
          if (cardHeight.value === undefined) {
            cardHeight.value = e.nativeEvent.layout.height;
          }
        }}
      >
        {/* Action icon revealed on swipe */}
        <Animated.View style={[styles.actionIconStyle, actionIconAnimatedStyle]}>
          <Ionicons name={actionIcon} size={24} color={colors.primary} />
        </Animated.View>

        {/* Main card — no Pressable needed, tap gesture handles it */}
        <Animated.View
          style={[
            styles.container,
            animatedStyle,
            { marginTop: 0, width: "100%" },
          ]}
        >
          <View style={styles.content}>
            <View style={styles.iconStyle}>
              <Ionicons name={startIcon} size={24} color={colors.primary} />
            </View>
            <View style={{ flex: 1, marginLeft: 8 }}>
              <Text style={typography.name}>{item.name}</Text>
              <Text
                style={[typography.caption, { color: colors.textSecondary }]}
              >
                {item.members} members · {item.tasks} tasks
              </Text>
            </View>
            <View style={styles.statusPill}>
              <Text
                style={{
                  fontSize: 11,
                  fontWeight: "600",
                  color:
                    item.status === "Active"
                      ? colors.success
                      : colors.textSecondary,
                }}
              >
                {item.status}
              </Text>
            </View>
          </View>
        </Animated.View>
      </Animated.View>
    </GestureDetector>
  );
}