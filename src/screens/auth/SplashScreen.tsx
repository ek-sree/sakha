import React, { useEffect } from 'react';
import {
  View,
  Text,
  Image,
  useColorScheme,
  StyleSheet,
  Dimensions,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  Easing,
} from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import BackgroundCircles from '../../components/layouts/BackgroundCircles';
import Button from '../../components/elements/Button';
import { COLORS } from '../../theme/color';
import { typography } from '../../theme/typography';
import { IMAGES } from '../../constants/image';
import { AuthStackParamList } from '../../types/StackParams/AuthStackPatams';

const { width } = Dimensions.get('window');

export default function SplashScreen() {
  const scheme = useColorScheme();
  const colors = scheme === 'dark' ? COLORS.dark : COLORS.light;
  const navigation =
    useNavigation<NativeStackNavigationProp<AuthStackParamList, 'Splash'>>();

  // Animated values
  const logoOpacity   = useSharedValue(0);
  const logoTranslateY = useSharedValue(24);
  const titleOpacity  = useSharedValue(0);
  const titleTranslateY = useSharedValue(20);
  const subtitleOpacity = useSharedValue(0);
  const bottomOpacity   = useSharedValue(0);
  const bottomTranslateY = useSharedValue(20);

  useEffect(() => {
    const ease = Easing.out(Easing.exp);

    logoOpacity.value    = withDelay(100, withTiming(1,    { duration: 700, easing: ease }));
    logoTranslateY.value = withDelay(100, withTiming(0,    { duration: 700, easing: ease }));

    titleOpacity.value    = withDelay(400, withTiming(1,   { duration: 600, easing: ease }));
    titleTranslateY.value = withDelay(400, withTiming(0,   { duration: 600, easing: ease }));

    subtitleOpacity.value = withDelay(650, withTiming(1,   { duration: 600, easing: ease }));

    bottomOpacity.value    = withDelay(850, withTiming(1,  { duration: 600, easing: ease }));
    bottomTranslateY.value = withDelay(850, withTiming(0,  { duration: 600, easing: ease }));
  }, []);

  const logoStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ translateY: logoTranslateY.value }],
  }));

  const titleStyle = useAnimatedStyle(() => ({
    opacity: titleOpacity.value,
    transform: [{ translateY: titleTranslateY.value }],
  }));

  const subtitleStyle = useAnimatedStyle(() => ({
    opacity: subtitleOpacity.value,
  }));

  const bottomStyle = useAnimatedStyle(() => ({
    opacity: bottomOpacity.value,
    transform: [{ translateY: bottomTranslateY.value }],
  }));

  return (
    <BackgroundCircles>
      {/* Centre content */}
      <View style={styles.center}>
        {/* App icon */}
        <Animated.View style={[styles.iconWrapper, { backgroundColor: colors.background }, logoStyle]}>
          <Image
            source={scheme === 'dark' ? IMAGES.LOGO.light : IMAGES.LOGO.dark}
            style={styles.icon}
            resizeMode="contain"
          />
        </Animated.View>

        {/* Title */}
        <Animated.Text
          style={[
            typography.heroTitle,
            { color: colors.textPrimary, marginTop: 28 },
            titleStyle,
          ]}
        >
          SAKHA
        </Animated.Text>

        {/* Subtitle */}
        <Animated.Text
          style={[
            typography.body,
            styles.subtitle,
            { color: colors.textSecondary },
            subtitleStyle,
          ]}
        >
          {'Your trusted circle.\nYour people.'}
        </Animated.Text>
      </View>

      {/* Bottom actions */}
      <Animated.View style={[styles.bottom, bottomStyle]}>
        <Button
          label="Get started"
          onPress={() => navigation.navigate('SignUp')}
          style={styles.cta}
        />
        <View style={styles.signinRow}>
          <Text style={[typography.caption, { color: colors.textSecondary }]}>
            Already have an account?{' '}
          </Text>
          <Text
            onPress={() => navigation.navigate('PhoneVerify')}
            style={[typography.caption, { color: colors.link, fontWeight: '600' }]}
          >
            Sign in
          </Text>
        </View>
      </Animated.View>
    </BackgroundCircles>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  iconWrapper: {
    width: 100,
    height: 100,
    borderRadius: 22,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    width: 80,
    height: 80,
  },
  subtitle: {
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 28,
  },
  bottom: {
    paddingHorizontal: 24,
    paddingBottom: 40,
    gap: 16,
  },
  cta: {
    width: width - 48,
  },
  signinRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
