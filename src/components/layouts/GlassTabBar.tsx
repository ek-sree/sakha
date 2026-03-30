import React, { useRef, useEffect } from 'react';
import {
  Animated,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@react-native-vector-icons/ionicons';

// ─── Types ────────────────────────────────────────────────────────────────────

export interface TabConfig {
  icon: string;
  iconActive: string;
  label: string;
}

interface GlassTabBarProps extends BottomTabBarProps {
  tabConfig: Record<string, TabConfig>;
}

// ─── Single tab item — ALL animations on native thread ───────────────────────

const TabItem = React.memo(function TabItem({
  route,
  isActive,
  onPress,
  onLongPress,
  isDark,
  config,
}: {
  route: { name: string; key: string };
  isActive: boolean;
  onPress: () => void;
  onLongPress: () => void;
  isDark: boolean;
  config: TabConfig;
}) {
  const scaleAnim   = useRef(new Animated.Value(1)).current;
  const opacityAnim = useRef(new Animated.Value(isActive ? 1 : 0.75)).current;
  // scaleX on pill instead of width — stays on native thread
  const pillScaleX  = useRef(new Animated.Value(isActive ? 1 : 0)).current;
  const pillOpacity = useRef(new Animated.Value(isActive ? 1 : 0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: isActive ? 1 : 0.94,
        useNativeDriver: true,
        damping: 15,
        stiffness: 220,
      }),
      Animated.timing(opacityAnim, {
        toValue: isActive ? 1 : 0.75,
        duration: 160,
        useNativeDriver: true,
      }),
      Animated.spring(pillScaleX, {
        toValue: isActive ? 1 : 0,
        useNativeDriver: true,
        damping: 18,
        stiffness: 220,
      }),
      Animated.timing(pillOpacity, {
        toValue: isActive ? 1 : 0,
        duration: 120,
        useNativeDriver: true,
      }),
    ]).start();
  }, [isActive]);

  const handlePress = () => {
    Animated.sequence([
      Animated.spring(scaleAnim, { toValue: 0.88, useNativeDriver: true, damping: 8, stiffness: 400 }),
      Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true, damping: 12, stiffness: 200 }),
    ]).start();
    onPress();
  };

  const activeColor   = isDark ? '#FFFFFF' : '#111111';
  const inactiveColor = isDark ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.5)';
  const pillBg        = isDark ? 'rgba(255,255,255,0.13)' : 'rgba(0,0,0,0.08)';

  return (
    <Pressable
      onPress={handlePress}
      onLongPress={onLongPress}
      style={styles.tabItem}
      accessibilityRole="button"
      accessibilityLabel={config.label}
      accessibilityState={{ selected: isActive }}
    >
      <Animated.View style={[styles.tabInner, { transform: [{ scale: scaleAnim }] }]}>
        {/* Pill via scaleX — native thread only */}
        <Animated.View
          style={[
            styles.pill,
            {
              backgroundColor: pillBg,
              opacity: pillOpacity,
              transform: [{ scaleX: pillScaleX }],
            },
          ]}
        />
        <Animated.View style={{ opacity: opacityAnim, alignItems: 'center', gap: 3 }}>
          <Ionicons
            name={(isActive ? config.iconActive : config.icon) as any}
            size={21}
            color={isActive ? activeColor : inactiveColor}
          />
          <Text
            style={[
              styles.label,
              {
                color: isActive ? activeColor : inactiveColor,
                fontWeight: isActive ? '600' : '500',
              },
            ]}
          >
            {config.label}
          </Text>
        </Animated.View>
      </Animated.View>
    </Pressable>
  );
});

// ─── Glass Tab Bar ────────────────────────────────────────────────────────────

export default function GlassTabBar({ state, descriptors, navigation, tabConfig }: GlassTabBarProps) {
  const insets = useSafeAreaInsets();
  const isDark = useColorScheme() === 'dark';

  const glassBg     = isDark ? 'rgba(16,16,18,0.78)' : 'rgba(255,255,255,0.82)';
  const glassBorder = isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.13)';
  const rimLight    = isDark ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.95)';

  return (
    <View style={[styles.wrapper, { paddingBottom: insets.bottom > 0 ? insets.bottom : 16 }]}>
      <View style={[styles.bar, { backgroundColor: glassBg, borderColor: glassBorder }]}>
        <View style={[styles.rimHighlight, { backgroundColor: rimLight }]} />

        {state.routes.map((route, index) => {
          const isFocused = state.index === index;

          const config: TabConfig = tabConfig[route.name] ?? {
            icon: 'ellipse-outline',
            iconActive: 'ellipse',
            label: route.name,
          };

          const onPress = () => {
            const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
            if (!isFocused && !event.defaultPrevented) navigation.navigate(route.name);
          };

          const onLongPress = () => {
            navigation.emit({ type: 'tabLongPress', target: route.key });
          };

          return (
            <TabItem
              key={route.key}
              route={route}
              isActive={isFocused}
              onPress={onPress}
              onLongPress={onLongPress}
              isDark={isDark}
              config={config}
            />
          );
        })}
      </View>
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 18,
    backgroundColor: 'transparent',
    pointerEvents: 'box-none',
  },
  bar: {
    flexDirection: 'row',
    borderRadius: 30,
    borderWidth: 1.5,
    paddingVertical: 8,
    paddingHorizontal: 6,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.12,
        shadowRadius: 24,
      },
      android: {
        elevation: 18,
      },
    }),
  },
  rimHighlight: {
    position: 'absolute',
    top: 0,
    left: 20,
    right: 20,
    height: 1,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabInner: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 7,
    paddingHorizontal: 10,
    borderRadius: 20,
    minWidth: 60,
    overflow: 'hidden',
  },
  pill: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 20,
  },
  label: {
    fontSize: 10,
    letterSpacing: 0.1,
  },
});