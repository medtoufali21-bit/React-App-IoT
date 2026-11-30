import Feather from '@expo/vector-icons/Feather';
import { StatusBar } from 'expo-status-bar';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BottomBar from '../components/BottomBar';
import DashboardChart from '../components/DashboardChart';
import SensorIllustration from '../components/SensorIllustration';

const ink = '#181F32';
const muted = '#5E6E83';
const blue = '#007CB7';
const purple = '#694CE0';
const deviceName = 'ESP8266';
const readings = [
  { hour: '00:00', temperature: 31.2, humidity: 90 },
  { hour: '02:00', temperature: 30.9, humidity: 87 },
  { hour: '04:00', temperature: 30.3, humidity: 90 },
  { hour: '06:00', temperature: 29.3, humidity: 89 },
  { hour: '08:00', temperature: 28.8, humidity: 84 },
  { hour: '10:00', temperature: 29.2, humidity: 86 },
  { hour: '12:00', temperature: 29.7, humidity: 88 },
  { hour: '14:00', temperature: 29.8, humidity: 89 },
  { hour: '16:00', temperature: 30.0, humidity: 88 },
  { hour: '18:00', temperature: 30.0, humidity: 87 },
  { hour: '20:00', temperature: 30.1, humidity: 88 },
];
const latest = readings[readings.length - 1];
const temperatures = readings.map(({ temperature }) => temperature);
const humidities = readings.map(({ humidity }) => humidity);
const extremes = [
  { label: 'Max. Temp.', icon: 'thermometer', value: `${Math.max(...temperatures).toFixed(1)}°C`, color: '#D53638' },
  { label: 'Min. Temp.', icon: 'thermometer', value: `${Math.min(...temperatures).toFixed(1)}°C`, color: blue },
  { label: 'Max. Humidité', icon: 'droplet', value: `${Math.max(...humidities)}%`, color: purple },
  { label: 'Min. Humidité', icon: 'droplet', value: `${Math.min(...humidities)}%`, color: blue },
] as const;

function MetricCard({ humidity = false }: { humidity?: boolean }) {
  const level = humidity ? latest.humidity : latest.temperature / 40 * 100;
  return (
    <View style={[styles.panel, styles.metric]}>
      <View style={styles.metricTop}>
        <Feather name={humidity ? 'droplet' : 'thermometer'} size={26} color={blue} />
        <View style={styles.metricText}>
          <Text style={styles.label}>{humidity ? 'Humidité' : 'Température'}</Text>
          <Text style={styles.metricValue}>{humidity ? `${latest.humidity}%` : `${latest.temperature.toFixed(1)}°C`}</Text>
          <Text
            style={[
              styles.chip,
              humidity ? styles.wet : styles.hot,
            ]}
          >
            {humidity ? 'Humide' : 'Chaud'}
          </Text>
        </View>
      </View>
      <View style={[styles.track, humidity && styles.humidityTrack]}>
        <View style={[styles.fill, humidity && styles.humidityFill, { width: `${level}%` }]} />
      </View>
    </View>
  );
}

export default function Dashboard() {
  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style="dark" />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.intro}>
          <SensorIllustration large />
          <View style={styles.header}>
            <View style={styles.headerCopy}>
              <Text accessibilityRole="header" style={styles.title}>Dashboard</Text>
              <Text style={styles.subtitle}>Surveillance en temps réel</Text>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Notifications"
              style={({ pressed }) => [styles.bell, pressed && styles.pressed]}
              onPress={() => Alert.alert('Notifications', 'Aucune notification dans cette démonstration.')}
            >
              <Feather name="bell" size={23} color={blue} />
            </Pressable>
          </View>

          <Pressable
            accessibilityRole="button"
            style={({ pressed }) => [styles.panel, styles.device, pressed && styles.pressed]}
            onPress={() => Alert.alert(deviceName, 'Capteur de démonstration\nÉtat : connecté')}
          >
            <View style={styles.deviceIcon}><Feather name="thermometer" size={22} color={blue} /></View>
            <View style={styles.deviceCopy}>
              <Text style={styles.deviceTitle}>{deviceName}</Text>
              <View style={styles.status}>
                <View style={styles.statusDot} />
                <Text style={styles.connected}>Connecté</Text>
              </View>
            </View>
            <Feather name="chevron-right" size={16} color={muted} />
          </Pressable>

          <View style={styles.metricRow}>
            <MetricCard />
            <MetricCard humidity />
          </View>
        </View>

        <DashboardChart readings={readings} />

        <View style={styles.extremes}>
          {extremes.map(({ label, icon, value, color }) => (
            <View key={label} style={[styles.panel, styles.extreme]}>
              <Feather name={icon} size={23} color={color} />
              <View style={styles.extremeCopy}>
                <Text style={styles.label}>{label}</Text>
                <Text style={styles.extremeValue}>{value}</Text>
              </View>
            </View>
          ))}
        </View>
        <Text style={styles.demo}>Mesures de démonstration</Text>
      </ScrollView>
      <BottomBar active="/dashboard" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1, backgroundColor: '#EDF2FC',
    backgroundImage: 'linear-gradient(150deg, #F3F6FF, #E8EFFB, #F0F4FD)',
  },
  scroll: { flex: 1 },
  content: { width: '100%', maxWidth: 520, alignSelf: 'center', paddingHorizontal: 15, paddingTop: 9, paddingBottom: 10, gap: 11 },
  intro: { overflow: 'hidden', borderRadius: 16, gap: 11 },
  header: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, paddingHorizontal: 4, marginBottom: 3 },
  headerCopy: { flex: 1, gap: 4 },
  title: { color: ink, fontSize: 30, letterSpacing: -0.85, fontWeight: '800' },
  subtitle: { color: muted, fontSize: 14 },
  bell: { width: 44, height: 44, borderRadius: 14, backgroundColor: '#F9FBFF', justifyContent: 'center', alignItems: 'center' },
  pressed: { opacity: 0.7 },
  panel: { backgroundColor: '#F8FAFE', borderWidth: 1, borderColor: '#FFF', borderRadius: 17 },
  device: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 9, marginRight: 27 },
  deviceIcon: { width: 36, height: 36, borderRadius: 11, justifyContent: 'center', alignItems: 'center', backgroundColor: '#E8F3FD' },
  deviceCopy: { flex: 1, gap: 3 },
  deviceTitle: { color: ink, fontSize: 15, fontWeight: '800' },
  status: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  statusDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#25BE73' },
  connected: { color: '#168049', fontSize: 11, fontWeight: '600' },
  metricRow: { flexDirection: 'row', gap: 9 },
  metric: { flex: 1, padding: 10, gap: 9 },
  metricTop: { flexDirection: 'row', gap: 6, alignItems: 'flex-start' },
  metricText: { flex: 1, gap: 3, alignItems: 'flex-start' },
  label: { color: muted, fontSize: 12 },
  metricValue: { color: ink, fontSize: 25, letterSpacing: -0.5, fontWeight: '800' },
  chip: { paddingHorizontal: 7, paddingVertical: 3, fontSize: 10, fontWeight: '700', borderRadius: 9, overflow: 'hidden' },
  hot: { color: '#AB3A1B', backgroundColor: '#FDECE4' },
  wet: { color: '#00679E', backgroundColor: '#E1F3FF' },
  track: { height: 6, borderRadius: 4, overflow: 'hidden', backgroundColor: '#DBEDFA' },
  humidityTrack: { backgroundColor: '#EBE8FC' },
  fill: { height: '100%', borderRadius: 4, backgroundColor: '#0EA9E2', backgroundImage: 'linear-gradient(90deg, #61D0F5, #079EDB)' },
  humidityFill: { backgroundColor: '#805FFB', backgroundImage: 'linear-gradient(90deg, #B2A2FC, #805FFB)' },
  extremes: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 8 },
  extreme: { width: '49%', padding: 9, minHeight: 51, flexDirection: 'row', alignItems: 'center', gap: 7 },
  extremeCopy: { flex: 1, gap: 2 },
  extremeValue: { color: ink, fontSize: 18, fontWeight: '800' },
  demo: { color: muted, fontSize: 11, textAlign: 'center' },
});
