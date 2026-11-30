import Feather from '@expo/vector-icons/Feather';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BottomBar from '../components/BottomBar';
import SensorChart, { type Metric } from '../components/SensorChart';
import SensorIllustration from '../components/SensorIllustration';

const palette = { ink: '#202634', muted: '#616F83', green: '#29BC79' };
const metrics = ['Temperature', 'Humidity'] as const;

function Reading({ icon, value, description, level }: {
  icon: 'thermometer' | 'droplet';
  value: string;
  description: string;
  level: number;
}) {
  return (
    <View style={styles.reading}>
      <View style={styles.readingRow}>
        <View style={styles.readingIcon}><Feather name={icon} size={26} color="#29A9DF" /></View>
        <View style={styles.readingText}>
          <Text style={styles.value}>{value}</Text>
          <Text style={styles.muted}>{description}</Text>
        </View>
      </View>
      <View style={styles.track}>
        <View style={[styles.progress, { width: `${level}%` }]} />
      </View>
    </View>
  );
}

export default function Accueil() {
  const [metric, setMetric] = useState<Metric>('Temperature');

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style="dark" />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.headerText}>
            <Text style={styles.title} accessibilityRole="header">Temp &amp; Humidity Sense</Text>
            <View style={styles.status}>
              <View style={styles.dot} />
              <Text style={styles.muted}>Sensor connected</Text>
              <Text style={styles.demo}>Demo</Text>
            </View>
          </View>
          <Pressable
            style={styles.iconButton}
            accessibilityRole="button"
            accessibilityLabel="Sensor settings"
            onPress={() => Alert.alert('Sensor settings', 'Settings will be available when a sensor is connected.')}
          >
            <Feather name="edit-3" color={palette.ink} size={20} />
          </Pressable>
        </View>

        <View style={styles.overview}>
          <SensorIllustration large />
          <View style={styles.readings}>
            <Reading icon="thermometer" value="30.1°C" description="Hot" level={59} />
            <Reading icon="droplet" value="88%" description="Damp" level={88} />
          </View>
        </View>

        <View style={styles.switcher} accessibilityRole="tablist">
          {metrics.map((item) => (
            <Pressable
              key={item}
              style={[styles.segment, item === metric && styles.selectedSegment]}
              accessibilityRole="tab"
              accessibilityState={{ selected: item === metric }}
              onPress={() => setMetric(item)}
            >
              <Text style={[styles.segmentText, item === metric && styles.selectedText]}>{item}</Text>
            </Pressable>
          ))}
        </View>

        <SensorChart key={metric} metric={metric} />
      </ScrollView>

      <BottomBar active="/accueil" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1, backgroundColor: '#ECF2FC',
    backgroundImage: 'linear-gradient(150deg, #F2F5FE, #EAF0FB, #F1F5FD)',
  },
  scroll: { flex: 1 },
  content: { width: '100%', maxWidth: 520, alignSelf: 'center', paddingHorizontal: 15, paddingBottom: 16 },
  header: { paddingTop: 8, paddingHorizontal: 44, marginBottom: 12 },
  iconButton: { position: 'absolute', right: 0, top: 8, width: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  headerText: { gap: 7, alignItems: 'center', paddingTop: 6 },
  title: { color: palette.ink, fontSize: 21, fontWeight: '700', textAlign: 'center', letterSpacing: -0.6 },
  status: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center', gap: 6 },
  dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: palette.green },
  muted: { fontSize: 13, color: palette.muted },
  demo: { fontSize: 11, color: palette.muted, borderLeftWidth: 1, borderColor: '#CCD9EA', paddingLeft: 6 },
  overview: { minHeight: 204, justifyContent: 'center', overflow: 'hidden', marginBottom: 8 },
  readings: { width: '59%', gap: 10 },
  reading: {
    borderRadius: 17, backgroundColor: '#F8FAFE', borderWidth: 1, borderColor: '#FFFFFF',
    paddingHorizontal: 13, paddingVertical: 10,
  },
  readingRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  readingIcon: { width: 40, borderRightWidth: 1, borderRightColor: '#D6E2F1' },
  readingText: { flex: 1 },
  value: { fontSize: 28, letterSpacing: -1, color: palette.ink, fontWeight: '800' },
  track: { height: 6, borderRadius: 5, backgroundColor: '#E6EFFA', marginTop: 9, overflow: 'hidden' },
  progress: { height: '100%', borderRadius: 5, backgroundColor: '#42B8E8', backgroundImage: 'linear-gradient(90deg, #9BE5FD, #40B5E7)' },
  switcher: { flexDirection: 'row', backgroundColor: '#E1E8F3', padding: 2, borderRadius: 22, marginBottom: 10 },
  segment: { flex: 1, minHeight: 41, borderRadius: 20, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4 },
  selectedSegment: { backgroundColor: '#FBFCFF', boxShadow: '0px 2px 5px rgba(64, 87, 128, 0.13)' },
  segmentText: { color: palette.muted, fontWeight: '600', fontSize: 14 },
  selectedText: { color: palette.ink, fontWeight: '700' },
});
