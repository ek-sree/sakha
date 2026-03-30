import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  LayoutChangeEvent,
  Pressable,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';
import { COLORS } from '../../../../theme/color';

interface Tab {
  key: string;
  label: string;
}

interface SwitchTabBarProps {
  tabs: Tab[];
  activeKey: string;
  onChange?: (key: string) => void;
}

export default function SwitchTabBar({
  tabs,
  activeKey,
  onChange,
}: SwitchTabBarProps) {
  const scheme = useColorScheme();
  const colors = scheme === 'dark' ? COLORS.dark : COLORS.light;

  const [containerWidth, setContainerWidth] = useState(0);

  const slideAnim = useRef(new Animated.Value(0)).current;

  const activeIndex = tabs.findIndex((t) => t.key === activeKey);

  const pillWidth =
    containerWidth > 0 ? (containerWidth - 10) / tabs.length : 0;

  const pillLeft = slideAnim.interpolate({
    inputRange: tabs.map((_, i) => i),
    outputRange: tabs.map((_, i) => 5 + i * pillWidth),
  });

  // Sync animation when activeKey changes
  useEffect(() => {
    if (activeIndex === -1) return;

    Animated.spring(slideAnim, {
      toValue: activeIndex,
      useNativeDriver: false,
      damping: 20,
      stiffness: 260,
    }).start();
  }, [activeKey]);

  const handlePress = (index: number) => {
    const key = tabs[index].key;
    if (key === activeKey) return;

    onChange?.(key);
  };

  const pillBg = colors.buttonBg;
  const activeText = colors.buttonText;
  const inactiveText = colors.textSecondary;
  const trackBg = colors.transparentCard;

  return (
    <View style={styles.container}>
      <View
        style={[styles.track, { backgroundColor: trackBg }]}
        onLayout={(e: LayoutChangeEvent) =>
          setContainerWidth(e.nativeEvent.layout.width)
        }
      >
        {/* Sliding pill */}
        {containerWidth > 0 && (
          <Animated.View
            style={[
              styles.pill,
              {
                backgroundColor: pillBg,
                width: pillWidth,
                left: pillLeft,
              },
            ]}
          />
        )}

        {tabs.map((tab, index) => {
          const isActive = tab.key === activeKey;

          return (
            <Pressable
              key={tab.key}
              onPress={() => handlePress(index)}
              style={styles.tab}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
            >
              <Text
                style={[
                  styles.label,
                  {
                    color: isActive ? activeText : inactiveText,
                    fontWeight: isActive ? '700' : '500',
                  },
                ]}
              >
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 14,
    alignItems: 'center',
  },
  track: {
    flexDirection: 'row',
    borderRadius: 16,
    padding: 5,
    marginTop: 20,
    width: '90%',
  },
  pill: {
    position: 'absolute',
    top: 5,
    bottom: 5,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
  },
  label: {
    fontSize: 14,
    letterSpacing: 0.1,
  },
});