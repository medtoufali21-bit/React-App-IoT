import Feather from '@expo/vector-icons/Feather';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { type ComponentRef, useRef, useState } from 'react';
import {
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import SensorIllustration from './src/components/SensorIllustration';

const colors = {
  ink: '#1C2333',
  muted: '#596881',
  icon: '#66758E',
  link: '#006CB7',
  line: '#CCD9EA',
};

export default function App() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const compact = width < 380;
  const passwordInput = useRef<ComponentRef<typeof TextInput>>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);

  function showUnavailable(title: string, message: string) {
    Keyboard.dismiss();
    Alert.alert(title, message);
  }

  function signIn() {
    Keyboard.dismiss();
    router.push('/accueil');
  }

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView style={styles.keyboard} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <View style={[styles.content, compact && styles.compactContent]}>
            <View style={styles.brand}>
              <Text accessibilityRole="header" style={[styles.brandTitle, compact && styles.compactBrand]}>
                Temp &amp; Humidity Sense
              </Text>
              <View style={styles.tagline}>
                <View style={styles.statusDot} />
                <Text style={styles.muted}>Smart sensor monitoring</Text>
              </View>
            </View>

            <View style={styles.hero}>
              <SensorIllustration />
              <View style={styles.heroCopy}>
                <Text accessibilityRole="header" style={[styles.heading, compact && styles.compactHeading]}>
                  Welcome Back
                </Text>
                <Text style={[styles.description, compact && styles.compactDescription]}>
                  Sign in to monitor temperature and humidity in real time.
                </Text>
              </View>
            </View>

            <View style={[styles.card, compact && styles.compactCard]}>
              <View style={styles.field}>
                <View style={styles.fieldIcon}><Feather name="mail" size={20} color={colors.icon} /></View>
                <TextInput

                  style={styles.input}
                  accessibilityLabel="Email"
                  placeholder="Email"
                  placeholderTextColor={colors.muted}
                  autoCapitalize="none"
                  autoCorrect={false}
                  autoComplete="email"
                  keyboardType="email-address"
                  returnKeyType="next"
                  submitBehavior="submit"
                  onSubmitEditing={() => passwordInput.current?.focus()}
                  value={email}
                  onChangeText={setEmail}
                />
              </View>
              <View style={styles.field}>
                <View style={styles.fieldIcon}><Feather name="lock" size={20} color={colors.icon} /></View>
                <TextInput
                  ref={passwordInput}
                  style={styles.input}
                  accessibilityLabel="Password"
                  placeholder="Password"
                  placeholderTextColor={colors.muted}
                  secureTextEntry={!passwordVisible}
                  autoCapitalize="none"
                  autoCorrect={false}
                  autoComplete="current-password"
                  returnKeyType="go"
                  onSubmitEditing={signIn}
                  value={password}
                  onChangeText={setPassword}
                />
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={passwordVisible ? 'Hide password' : 'Show password'}
                  onPress={() => setPasswordVisible((visible) => !visible)}
                  style={styles.reveal}
                >
                  <Feather name={passwordVisible ? 'eye-off' : 'eye'} size={21} color={colors.icon} />
                </Pressable>
              </View>

              <Pressable
                accessibilityRole="button"
                style={styles.forgot}
                onPress={() => showUnavailable('Forgot password?', 'Password reset will be available once the authentication service is connected.')}
              >
                <Text style={styles.link}>Forgot password?</Text>
              </Pressable>

              <Pressable accessibilityRole="button" style={({ pressed }) => [styles.primary, pressed && styles.pressed]} onPress={signIn}>
                <Text style={styles.primaryLabel}>Sign In</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                style={({ pressed }) => [styles.secondary, pressed && styles.pressed]}
                onPress={() => showUnavailable('Create Account', 'Account creation will be available once the authentication service is connected.')}
              >
                <Text style={styles.secondaryLabel}>Create Account</Text>
              </Pressable>

              <View style={styles.divider}>
                <View style={styles.line} />
                <Text style={styles.muted}>or continue with</Text>
                <View style={styles.line} />
              </View>

              <View style={styles.providers}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Continue with Google"
                  style={({ pressed }) => [styles.provider, pressed && styles.pressed]}
                  onPress={() => showUnavailable('Google', 'Google sign-in will be available once the provider is configured.')}
                >
                  <FontAwesome name="google" size={20} color="#3478CF" />
                  <Text style={styles.providerLabel}>Google</Text>
                </Pressable>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Continue with Apple"
                  style={({ pressed }) => [styles.provider, pressed && styles.pressed]}
                  onPress={() => showUnavailable('Apple', 'Apple sign-in will be available once the provider is configured.')}
                >
                  <FontAwesome name="apple" size={22} color={colors.ink} />
                  <Text style={styles.providerLabel}>Apple</Text>
                </Pressable>
              </View>

              <Text style={styles.footer}>
                By continuing, you agree to our{' '}
                <Text
                  accessibilityRole="link"
                  style={styles.link}
                  onPress={() => showUnavailable('Terms & Privacy Policy', 'The terms and privacy policy have yet to be published.')}
                >
                  Terms &amp; Privacy Policy
                </Text>
              </Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#ECF2FC',
    backgroundImage: 'linear-gradient(155deg, #F4F5FD, #E8F0FC, #F2F5FD)',
  },
  keyboard: { flex: 1 },
  content: { width: '100%', maxWidth: 520, alignSelf: 'center', paddingHorizontal: 16, paddingBottom: 14 },
  compactContent: { paddingHorizontal: 12 },
  brand: { alignItems: 'center', paddingTop: 14, paddingHorizontal: 6, gap: 8 },
  brandTitle: { color: colors.ink, fontSize: 23, fontWeight: '700', textAlign: 'center', letterSpacing: -0.65 },
  compactBrand: { fontSize: 21 },
  tagline: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  statusDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#33C980' },
  muted: { color: colors.muted, fontSize: 14 },
  hero: { minHeight: 177, justifyContent: 'center', paddingVertical: 20, overflow: 'hidden' },
  heroCopy: { paddingLeft: 8, paddingRight: 85 },
  heading: { color: colors.ink, fontWeight: '800', fontSize: 32, letterSpacing: -1.3, marginBottom: 7 },
  compactHeading: { fontSize: 28 },
  description: { color: colors.muted, fontSize: 15, lineHeight: 22, maxWidth: 222 },
  compactDescription: { maxWidth: 175 },
  card: {
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#FFFFFF',
    paddingHorizontal: 17,
    paddingTop: 18,
    paddingBottom: 17,
    backgroundColor: '#F6F8FD',
    backgroundImage: 'linear-gradient(115deg, #F8FAFE, #F1F5FC)',
    boxShadow: '0px 7px 25px rgba(93, 120, 166, 0.10)',
  },
  compactCard: { paddingHorizontal: 13 },
  field: {
    minHeight: 49,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EBF0F8',
    borderWidth: 1,
    borderColor: '#FFFFFF',
    borderRadius: 16,
    marginBottom: 10,
  },
  fieldIcon: { width: 51, alignItems: 'center', borderRightWidth: 1, borderRightColor: colors.line },
  input: { flex: 1, minWidth: 0, paddingHorizontal: 12, paddingVertical: 10, fontSize: 16, color: colors.ink },
  reveal: { minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  forgot: { alignSelf: 'flex-end', minHeight: 44, justifyContent: 'center', marginTop: -6, marginBottom: 8 },
  link: { color: colors.link, fontWeight: '600' },
  primary: {
    minHeight: 46,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 9,
    backgroundColor: '#007BAC',
    backgroundImage: 'linear-gradient(120deg, #087AA7, #00739F)',
    boxShadow: '0px 5px 12px rgba(17, 126, 174, 0.20)',
  },
  primaryLabel: { color: '#FFFFFF', fontSize: 17, fontWeight: '700' },
  secondary: {
    minHeight: 46,
    marginTop: 11,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#B7CBE1',
    paddingVertical: 9,
  },
  secondaryLabel: { color: '#385477', fontSize: 16, fontWeight: '700' },
  pressed: { opacity: 0.72 },
  divider: { flexDirection: 'row', alignItems: 'center', gap: 11, marginVertical: 17, paddingHorizontal: 8 },
  line: { flex: 1, height: 1, backgroundColor: colors.line },
  providers: { flexDirection: 'row', gap: 10 },
  provider: {
    flex: 1,
    minHeight: 45,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    borderRadius: 16,
    borderColor: '#FFFFFF',
    borderWidth: 1,
    padding: 7,
    backgroundColor: '#F7F9FD',
    boxShadow: '0px 3px 10px rgba(86, 112, 157, 0.10)',
  },
  providerLabel: { color: '#43546F', fontSize: 15, fontWeight: '600' },
  footer: { color: colors.muted, fontSize: 12, lineHeight: 18, textAlign: 'center', marginTop: 18 },
});
