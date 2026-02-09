import React, { useState } from "react";
import { View, Text, TextInput, Pressable } from "react-native";
import { useAuth } from "../store/auth";
import { colors, spacing } from "../utils/theme";

const AuthScreen = () => {
  const { requestOtp, verifyOtp, error } = useAuth();
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState<string | null>(null);

  const handleSendOtp = async () => {
    const code = await requestOtp(phone);
    setGeneratedOtp(code);
  };

  const handleVerify = async () => {
    await verifyOtp(phone, otp);
  };

  return (
    <View style={{ flex: 1, padding: spacing.md, justifyContent: "center", backgroundColor: colors.white }}>
      <Text style={{ fontSize: 22, fontWeight: "800", color: colors.black }}>Login</Text>
      <TextInput
        placeholder="Mobile number"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
        style={{
          borderWidth: 1,
          borderColor: colors.gray100,
          marginTop: spacing.sm,
          padding: spacing.sm,
          borderRadius: 8,
        }}
      />
      <Pressable
        onPress={handleSendOtp}
        style={{
          marginTop: spacing.sm,
          backgroundColor: colors.yellow,
          paddingVertical: 10,
          borderRadius: 8,
        }}
      >
        <Text style={{ textAlign: "center", fontWeight: "700", color: colors.black }}>
          Generate OTP
        </Text>
      </Pressable>
      {generatedOtp ? (
        <Text style={{ marginTop: spacing.sm, color: colors.black }}>
          OTP: {generatedOtp}
        </Text>
      ) : null}
      <TextInput
        placeholder="Enter OTP"
        value={otp}
        onChangeText={setOtp}
        keyboardType="number-pad"
        style={{
          borderWidth: 1,
          borderColor: colors.gray100,
          marginTop: spacing.sm,
          padding: spacing.sm,
          borderRadius: 8,
        }}
      />
      <Pressable
        onPress={handleVerify}
        style={{
          marginTop: spacing.sm,
          backgroundColor: colors.black,
          paddingVertical: 10,
          borderRadius: 8,
        }}
      >
        <Text style={{ textAlign: "center", fontWeight: "700", color: colors.white }}>
          Verify
        </Text>
      </Pressable>
      {error ? <Text style={{ marginTop: spacing.sm, color: "#E5484D" }}>{error}</Text> : null}
      <Text style={{ marginTop: spacing.md, color: colors.gray400 }}>
        TODO: Replace on-screen OTP with real SMS provider for production.
      </Text>
    </View>
  );
};

export default AuthScreen;
