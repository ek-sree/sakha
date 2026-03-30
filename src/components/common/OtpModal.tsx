import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  Easing,
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  PanResponder,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  useColorScheme,
  View,
} from 'react-native';
import { COLORS } from '../../theme/color';
import { typography } from '../../theme/typography';
import Button from '../elements/Button';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');
const OTP_LENGTH = 6;
const RESEND_SECONDS = 30; // 1:20

// ─── Types ────────────────────────────────────────────────────────────────────

export type OtpVerifyModalProps = {
  visible: boolean;
  /** 'email' | 'phone' — drives title, subtitle and button label */
  type: 'email' | 'phone';
  /** The masked/full value shown in subtitle, e.g. "arjun@gmail.com" or "+91 98765 43210" */
  target: string;
  /** Called with the 6-digit code when user taps Verify */
  onVerify: (otp: string) => Promise<void> | void;
  /** Called when user dismisses without verifying */
  onClose: () => void;
  /** Called when user taps Resend */
  onResend?: () => Promise<void> | void;
  /** Override OTP length, default 6 */
  otpLength?: number;
  /** Override resend countdown seconds, default 80 */
  resendSeconds?: number;
};

// ─── Component ────────────────────────────────────────────────────────────────

export default function OtpVerifyModal({
  visible,
  type,
  target,
  onVerify,
  onClose,
  onResend,
  otpLength = OTP_LENGTH,
  resendSeconds = RESEND_SECONDS,
}: OtpVerifyModalProps) {
  const scheme = useColorScheme();
  const colors = scheme === 'dark' ? COLORS.dark : COLORS.light;

  const [otp, setOtp] = useState<string[]>(Array(otpLength).fill(''));
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [countdown, setCountdown] = useState(resendSeconds);
  const [canResend, setCanResend] = useState(false);

  const inputRefs = useRef<(TextInput | null)[]>([]);
  const translateY = useRef(new Animated.Value(SCREEN_HEIGHT)).current;
  const backdropOpacity = useRef(new Animated.Value(0)).current;
  const shakeAnim = useRef(new Animated.Value(0)).current;
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // ─── Animation helpers ──────────────────────────────────────────────────────

  const slideIn = useCallback(() => {
    Animated.parallel([
      Animated.spring(translateY, {
        toValue: 0,
        useNativeDriver: true,
        damping: 20,
        stiffness: 180,
      }),
      Animated.timing(backdropOpacity, {
        toValue: 1,
        duration: 250,
        useNativeDriver: true,
      }),
    ]).start();
  }, [translateY, backdropOpacity]);

  const slideOut = useCallback((cb?: () => void) => {
    Animated.parallel([
      Animated.timing(translateY, {
        toValue: SCREEN_HEIGHT,
        duration: 280,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(backdropOpacity, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }),
    ]).start(cb);
  }, [translateY, backdropOpacity]);

  const shake = useCallback(() => {
    shakeAnim.setValue(0);
    Animated.sequence([
      Animated.timing(shakeAnim, { toValue: 10, duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -10, duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 8, duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -8, duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 0, duration: 60, useNativeDriver: true }),
    ]).start();
  }, [shakeAnim]);

  // ─── Visibility lifecycle ───────────────────────────────────────────────────

  useEffect(() => {
    if (visible) {
      reset();
      slideIn();
      startTimer();
      setTimeout(() => inputRefs.current[0]?.focus(), 400);
    } else {
      stopTimer();
    }
  }, [visible]);

  // ─── Countdown timer ────────────────────────────────────────────────────────

  const startTimer = () => {
    setCountdown(resendSeconds);
    setCanResend(false);
    timerRef.current = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          stopTimer();
          setCanResend(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, '0')}`;
  };

  // ─── Reset state ────────────────────────────────────────────────────────────

  const reset = () => {
    setOtp(Array(otpLength).fill(''));
    setActiveIndex(0);
    setError('');
    setLoading(false);
  };

  // ─── Swipe down to close ────────────────────────────────────────────────────

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) => g.dy > 10,
      onPanResponderMove: (_, g) => {
        if (g.dy > 0) translateY.setValue(g.dy);
      },
      onPanResponderRelease: (_, g) => {
        if (g.dy > 100) {
          handleClose();
        } else {
          Animated.spring(translateY, { toValue: 0, useNativeDriver: true }).start();
        }
      },
    })
  ).current;

  // ─── OTP input logic ────────────────────────────────────────────────────────

  const handleChange = (text: string, index: number) => {
    // Allow paste of full OTP
    if (text.length > 1) {
      const digits = text.replace(/\D/g, '').slice(0, otpLength).split('');
      const next = [...Array(otpLength).fill('')];
      digits.forEach((d, i) => { next[i] = d; });
      setOtp(next);
      const focusIdx = Math.min(digits.length, otpLength - 1);
      setActiveIndex(focusIdx);
      inputRefs.current[focusIdx]?.focus();
      return;
    }

    const digit = text.replace(/\D/g, '');
    const next = [...otp];
    next[index] = digit;
    setOtp(next);
    setError('');

    if (digit && index < otpLength - 1) {
      inputRefs.current[index + 1]?.focus();
      setActiveIndex(index + 1);
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      const next = [...otp];
      next[index - 1] = '';
      setOtp(next);
      inputRefs.current[index - 1]?.focus();
      setActiveIndex(index - 1);
    }
  };

  // ─── Submit ─────────────────────────────────────────────────────────────────

  const handleVerify = async () => {
    const code = otp.join('');
    if (code.length < otpLength) {
      setError('Please enter the complete code.');
      shake();
      return;
    }
    Keyboard.dismiss();
    setLoading(true);
    try {
      await onVerify(code);
      slideOut();
    } catch (err: any) {
      setError(err?.message || 'Invalid code. Please try again.');
      shake();
      setOtp(Array(otpLength).fill(''));
      setActiveIndex(0);
      setTimeout(() => inputRefs.current[0]?.focus(), 100);
    } finally {
      setLoading(false);
    }
  };

  // ─── Resend ─────────────────────────────────────────────────────────────────

  const handleResend = async () => {
    if (!canResend) return;
    try {
      await onResend?.();
      reset();
      startTimer();
      setTimeout(() => inputRefs.current[0]?.focus(), 100);
    } catch (err: any) {
      setError(err?.message || 'Failed to resend. Please try again.');
    }
  };

  // ─── Close ──────────────────────────────────────────────────────────────────

  const handleClose = () => {
    Keyboard.dismiss();
    slideOut(() => {
      reset();
      stopTimer();
      onClose();
    });
  };

  // ─── Derived ────────────────────────────────────────────────────────────────

  const title = type === 'email' ? 'Check your inbox' : 'Check your messages';
  const subtitle = type === 'email'
    ? 'We sent a 6-digit code to'
    : 'We sent a 6-digit code to';
  const buttonLabel = type === 'email' ? 'Verify email' : 'Verify phone';

  const isComplete = otp.every(d => d !== '');
  const verifiedColor = '#22C55E';
  const errorColor = colors.error ?? '#EF4444';

  // ─── Render ──────────────────────────────────────────────────────────────────

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      statusBarTranslucent
      onRequestClose={handleClose}
    >
      {/* Backdrop */}
      <TouchableWithoutFeedback onPress={handleClose}>
        <Animated.View style={[styles.backdrop, { opacity: backdropOpacity }]} />
      </TouchableWithoutFeedback>

      {/* Sheet */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.kavWrapper}
        pointerEvents="box-none"
      >
        <Animated.View
          style={[
            styles.sheet,
            {
              backgroundColor: scheme === 'dark' ? '#1C1C1E' : '#FFFFFF',
              transform: [{ translateY }],
            },
          ]}
        >
          {/* Drag handle */}
          <View {...panResponder.panHandlers} style={styles.dragArea}>
            <View style={[styles.handle, { backgroundColor: scheme === 'dark' ? 'rgba(255,255,255,0.2)' : '#D1D1D6' }]} />
          </View>

          {/* Content */}
          <View style={styles.content}>
            <Text style={[styles.title, { color: colors.textPrimary }]}>{title}</Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              {subtitle}
            </Text>
            <Text style={[styles.target, { color: colors.textPrimary }]}>{target}</Text>

            {/* OTP Boxes */}
            <Animated.View
              style={[
                styles.otpRow,
                { transform: [{ translateX: shakeAnim }] },
              ]}
            >
              {otp.map((digit, i) => {
                const isFocused = activeIndex === i;
                const isFilled = !!digit;
                const hasError = !!error;

                const boxBorder = hasError
                  ? errorColor
                  : isFocused
                  ? colors.primary
                  : isFilled
                  ? colors.primary
                  : scheme === 'dark'
                  ? 'rgba(255,255,255,0.08)'
                  : 'rgba(0,0,0,0.10)';

                const boxBg = isFilled && !isFocused
                  ? scheme === 'dark'
                    ? 'rgba(255,255,255,0.06)'
                    : 'rgba(0,0,0,0.03)'
                  : 'transparent';

                return (
                  <View
                    key={i}
                    style={[
                      styles.otpBox,
                      {
                        borderColor: boxBorder,
                        backgroundColor: boxBg,
                        borderWidth: isFocused ? 2 : 1.5,
                      },
                    ]}
                  >
                    <TextInput
                      ref={r => { inputRefs.current[i] = r; }}
                      value={digit}
                      onChangeText={t => handleChange(t, i)}
                      onKeyPress={e => handleKeyPress(e, i)}
                      onFocus={() => setActiveIndex(i)}
                      keyboardType="number-pad"
                      maxLength={otpLength} // allows paste
                      selectTextOnFocus
                      style={[
                        styles.otpInput,
                        { color: colors.textPrimary },
                      ]}
                      caretHidden
                    />
                  </View>
                );
              })}
            </Animated.View>

            {/* Error */}
            {error ? (
              <Text style={[styles.errorText, { color: errorColor }]}>{error}</Text>
            ) : null}

            {/* Verify button */}
            <Button
              label={loading ? 'Verifying...' : buttonLabel}
              onPress={handleVerify}
              style={[styles.button, { opacity: loading ? 0.7 : 1 }]}
              disabled={loading || !isComplete}
            />

            {/* Resend row */}
            <View style={styles.resendRow}>
              <Text style={[styles.resendBase, { color: colors.textSecondary }]}>
                Didn't get it?{' '}
              </Text>
              {canResend ? (
                <TouchableOpacity onPress={handleResend}>
                  <Text style={[styles.resendActive, { color: colors.primary }]}>Resend</Text>
                </TouchableOpacity>
              ) : (
                <Text style={[styles.resendTimer, { color: colors.primary }]}>
                  Resend in {formatTime(countdown)}
                </Text>
              )}
            </View>

            <Text style={[styles.spamHint, { color: colors.textSecondary }]}>
              {type === 'email' ? 'Check spam folder' : 'Check all SMS inboxes'}
            </Text>
          </View>
        </Animated.View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  kavWrapper: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  sheet: {
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingBottom: Platform.OS === 'ios' ? 40 : 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 20,
  },
  dragArea: {
    alignItems: 'center',
    paddingTop: 12,
    paddingBottom: 4,
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: 2,
  },
  content: {
    paddingHorizontal: 28,
    paddingTop: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '600',
    letterSpacing: -0.5,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
  },
  target: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 32,
  },
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 8,
  },
  otpBox: {
    flex: 1,
    aspectRatio: 0.85,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  otpInput: {
    fontSize: 22,
    fontWeight: '600',
    textAlign: 'center',
    width: '100%',
    height: '100%',
    padding: 0,
  },
  errorText: {
    fontSize: 13,
    marginBottom: 12,
    marginTop: 4,
    textAlign: 'center',
  },
  button: {
    marginTop: 20,
    marginBottom: 20,
    borderRadius: 28,
  },
  resendRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  resendBase: {
    fontSize: 14,
  },
  resendActive: {
    fontSize: 14,
    fontWeight: '600',
  },
  resendTimer: {
    fontSize: 14,
    fontWeight: '600',
  },
  spamHint: {
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 4,
  },
});