import type { KeyboardTypeOptions } from "react-native";
import type { ReactNode } from "react";
import React, { useState } from "react";
import { StyleSheet, Text, TextInput, useColorScheme, View, TouchableOpacity } from "react-native";
import { useAnimatedStyle, useSharedValue } from "react-native-reanimated";
import { COLORS } from "../../theme/color";
import { Ionicons } from '@react-native-vector-icons/ionicons';


export default function Input({
  icon,
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry = false,
  keyboardType = 'default',
  autoCapitalize = 'none',
  error,
  onFocus,
  onBlur,
  verifyReq = false,       
  isVerified = false,     
  onVerifyPress,         
  styleProps,  
}: {
  icon?: ReactNode;
  label?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  keyboardType?: KeyboardTypeOptions;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  error?: string;
  onFocus?: () => void;
  onBlur?: () => void;
  verifyReq?: boolean;
  isVerified?: boolean;
  onVerifyPress?: () => void;
  styleProps?: object;
}) {
  const scheme = useColorScheme();
  const colors = scheme === 'dark' ? COLORS.dark : COLORS.light;
  const scale = useSharedValue(1);
  const [focused, setFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const baseBorder = scheme === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(20,20,20,0.12)';
  const focusColor = colors.primary;
  const errorColor = colors.error;
  const verifiedColor = '#22C55E'; // green-500

  // Border priority: error > verified (green) > focused > base
  const borderColor = error
    ? errorColor
    : isVerified
    ? verifiedColor
    : focused
    ? focusColor
    : baseBorder;

  return (
    <View style={{ marginBottom: 12 }}>
      <Text style={[styles.label, { color: colors.textSecondary, marginBottom: 8 }]}>{label}</Text>

      <View style={[styles.inputWrap, { borderColor }, styleProps]}>
        {/* Left icon */}
        <View style={styles.inputIcon}>{icon}</View>

        {/* Text field */}
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.textSecondary}
          style={[styles.input, { color: colors.textPrimary }]}
          keyboardType={keyboardType}
          secureTextEntry={secureTextEntry && !showPassword}
          autoCapitalize={autoCapitalize}
          onFocus={() => { setFocused(true); onFocus && onFocus(); }}
          onBlur={() => { setFocused(false); onBlur && onBlur(); }}
        />

        {/* Right accessory — priority: secureTextEntry > isVerified > verifyReq */}
        {secureTextEntry ? (
          <TouchableOpacity onPress={() => setShowPassword(s => !s)} style={styles.rightAction}>
            <Text style={[styles.actionText, { color: '#8C7AE6' }]}>
              {showPassword ? 'Hide' : 'Show'}
            </Text>
          </TouchableOpacity>
        ) : isVerified ? (
          <View style={styles.verifiedBadge}>
            <Ionicons name="checkmark-circle" size={16} color={verifiedColor} />
            <Text style={[styles.actionText, { color: verifiedColor, marginLeft: 4 }]}>Verified</Text>
          </View>
        ) : verifyReq ? (
          <TouchableOpacity onPress={onVerifyPress} style={styles.rightAction}>
            <Text style={[styles.actionText, { color: colors.primary }]}>Verify</Text>
            <Ionicons name="arrow-forward" size={14} color={colors.primary} style={{ marginLeft: 2 }} />
          </TouchableOpacity>
        ) : null}
      </View>

      {/* Error message */}
      {error ? (
        <View style={styles.errorRow}>
          <Ionicons name="alert-circle-outline" size={14} color={errorColor} style={styles.errorIcon} />
          <Text style={[styles.errorText, { color: errorColor }]}>{error}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 12,
    // backgroundColor: 'transparent',
  },
  inputIcon: {
    marginRight: 12,
    width: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    flex: 1,
    fontSize: 16,
    padding: 0,

  },
  label: {
    fontSize: 12,
    lineHeight: 16,
    paddingHorizontal: 2,
  },
  rightAction: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 12,
  },
  actionText: {
    fontSize: 12,
    fontWeight: '600',
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 12,
  },
  errorRow: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  errorIcon: {
    marginRight: 8,
    fontSize: 14,
  },
  errorText: {
    fontSize: 12,
  },
});