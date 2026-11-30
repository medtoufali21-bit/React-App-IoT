import Feather from '@expo/vector-icons/Feather';
import { StatusBar } from 'expo-status-bar';
import { useMemo, useState } from 'react';
import { Alert, FlatList, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BottomBar from '../components/BottomBar';
import SensorIllustration from '../components/SensorIllustration';

const ink = '#181F32';
const muted = '#5E6E83';
const blue = '#007CB7';
const dateFormat = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' });
const shortDate = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short' });
const timeFormat = new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit' });
const periods = [
  { label: 'Aujourd’hui', offset: 0, days: 1 },
  { label: 'Hier', offset: 1, days: 1 },
  { label: '7 jours', offset: 0, days: 7 },
  { label: '30 jours', offset: 0, days: 30 },
] as const;

type Measurement = { date: Date; temperature: number; humidity: number };

function makeDemoDays() {
  const today = new Date();
  return Array.from({ length: 30 }, (_, offset) => {
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - offset, 12);
    const latestHour = offset === 0 ? Math.min(today.getHours(), 16) : 23;
    const samples = Array.from({ length: latestHour + 1 }, (_, index): Measurement => {
      const hour = latestHour - index;
      const dateAtHour = new Date(date);
      dateAtHour.setHours(hour);
      const wave = Math.cos((hour - 13) * Math.PI / 12);
      const variation = Math.sin(offset * 0.85);
      return {
        date: dateAtHour,
        temperature: 29.1 + 2.1 * wave + variation,
        humidity: 89 - 4.4 * wave + variation * 2,
      };
    });
    return { date, samples: samples.filter((sample, index) => sample.date.getHours() === latestHour - index) };
  });
}

function Summary({ kind, measurements }: {
  kind: 'temperature' | 'humidity';
  measurements: Measurement[];
}) {
  const temperature = kind === 'temperature';
  const average = measurements.reduce((total, measurement) => total + measurement[kind], 0) / measurements.length;
  const color = temperature ? '#28A9E1' : '#666AF2';
  const recent = measurements.slice(0, 6).reverse().map((measurement) => measurement[kind]);
  const min = Math.min(...recent);
  const range = Math.max(0.1, Math.max(...recent) - min);
  const points = recent.map((value, index) => ({ x: index * 9, y: 20 - (value - min) / range * 17 }));

  return (
    <View style={styles.summary}>
      <Feather name={temperature ? 'thermometer' : 'droplet'} size={23} color={color} />
      <View style={styles.summaryCopy}>
        <Text style={styles.summaryLabel}>{temperature ? 'Température moyenne' : 'Humidité moyenne'}</Text>
        <Text style={styles.average}>{temperature ? `${average.toFixed(1)}°C` : `${average.toFixed(0)}%`}</Text>
      </View>
      <View style={styles.sparkline} pointerEvents="none" importantForAccessibility="no-hide-descendants">
        {points.slice(0, -1).map((point, index) => {
          const dy = points[index + 1].y - point.y;
          const length = Math.hypot(9, dy);
          return (
            <View key={index} style={StyleSheet.absoluteFill}>
              <View style={[styles.sparkFill, { left: point.x, top: point.y, backgroundColor: color }]} />
              <View style={[styles.sparkLine, {
                backgroundColor: color, left: point.x + (9 - length) / 2, top: point.y + dy / 2,
                width: length + 0.5, transform: [{ rotate: `${Math.atan2(dy, 9)}rad` }],
              }]} />
            </View>
          );
        })}
      </View>
    </View>
  );
}

export default function Historique() {
  const [demoDays] = useState(makeDemoDays);
  const [period, setPeriod] = useState<number | null>(0);
  const [dateIndex, setDateIndex] = useState(0);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const selectedPeriod = period === null ? undefined : periods[period];
  const firstDay = selectedPeriod?.offset ?? dateIndex;
  const days = selectedPeriod?.days ?? 1;
  const measurements = useMemo(
    () => demoDays.slice(firstDay, firstDay + days).flatMap(({ samples }) => samples),
    [demoDays, firstDay, days],
  );
  const dateLabel = days === 1
    ? dateFormat.format(demoDays[firstDay].date)
    : `${shortDate.format(demoDays[firstDay + days - 1].date)} – ${dateFormat.format(demoDays[firstDay].date)}`;

  function chooseDate(index: number) {
    setDateIndex(index);
    setPeriod(index < 2 ? index : null);
    setCalendarOpen(false);
  }

  function showMeasurement(item: Measurement) {
    Alert.alert(
      `${dateFormat.format(item.date)} à ${timeFormat.format(item.date)}`,
      `Température : ${item.temperature.toFixed(1)}°C\nHumidité : ${item.humidity.toFixed(0)}%\nMesure de démonstration`,
    );
  }

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style="dark" />
      <FlatList
        style={styles.list}
        contentContainerStyle={styles.content}
        data={measurements}
        keyExtractor={(item) => item.date.toISOString()}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            <View style={styles.intro}>
              <SensorIllustration large />
              <View style={styles.headingRow}>
                <View style={styles.headingCopy}>
                  <Text style={styles.title} accessibilityRole="header">Historique</Text>
                  <Text style={styles.subtitle}>Mesures de température et d’humidité</Text>
                </View>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Choisir une date"
                  style={styles.calendarButton}
                  onPress={() => setCalendarOpen(true)}
                >
                  <Feather name="calendar" size={23} color={blue} />
                </Pressable>
              </View>

              <View style={styles.filters} accessibilityRole="tablist">
                {periods.map(({ label }, index) => (
                  <Pressable
                    key={label}
                    accessibilityRole="tab"
                    accessibilityState={{ selected: period === index }}
                    onPress={() => setPeriod(index)}
                    style={[styles.filter, period === index && styles.activeFilter]}
                  >
                    <Text style={[styles.filterLabel, period === index && styles.activeFilterLabel]}>{label}</Text>
                  </Pressable>
                ))}
              </View>
              <Pressable
                style={styles.dateButton}
                accessibilityRole="button"
                accessibilityLabel={`Choisir une date, ${dateLabel}`}
                onPress={() => setCalendarOpen(true)}
              >
                <Feather name="calendar" size={17} color={muted} />
                <Text style={styles.dateLabel}>{dateLabel}</Text>
                <Feather name="chevron-down" size={17} color={muted} />
              </Pressable>

              <View style={styles.summaries}>
                <Summary kind="temperature" measurements={measurements} />
                <Summary kind="humidity" measurements={measurements} />
              </View>
            </View>
            <View style={styles.section}>
              <Feather name="list" size={21} color={muted} />
              <Text accessibilityRole="header" style={styles.sectionTitle}>Mesures ({measurements.length})</Text>
              <Text style={styles.demo}>Démo</Text>
            </View>
          </>
        }
        renderItem={({ item }) => (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`${dateFormat.format(item.date)}, ${timeFormat.format(item.date)}, ${item.temperature.toFixed(1)} degrés Celsius, ${item.humidity.toFixed(0)} pour cent d’humidité`}
            style={({ pressed }) => [styles.row, pressed && styles.pressed]}
            onPress={() => showMeasurement(item)}
          >
            <View style={styles.rowTime}>
              <Feather name="clock" size={16} color={muted} />
              <View style={styles.rowTimeText}>
                <Text style={styles.time}>{timeFormat.format(item.date)}</Text>
                {days > 1 && <Text style={styles.rowDate}>{shortDate.format(item.date)}</Text>}
              </View>
            </View>
            <View style={styles.rowMetric}>
              <Feather name="thermometer" size={18} color="#D86D10" />
              <Text style={styles.rowValue}>{item.temperature.toFixed(1)}°C</Text>
            </View>
            <View style={styles.rowMetric}>
              <Feather name="droplet" size={18} color="#1196CB" />
              <Text style={styles.rowValue}>{item.humidity.toFixed(0)}%</Text>
            </View>
            <Feather name="chevron-right" size={17} color={muted} />
          </Pressable>
        )}
      />
      <BottomBar active="/historique" />

      <Modal visible={calendarOpen} onRequestClose={() => setCalendarOpen(false)} transparent animationType="fade">
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard} accessibilityViewIsModal>
            <View style={styles.modalHeader}>
              <Text accessibilityRole="header" style={styles.sectionTitle}>Choisir une date</Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Fermer"
                style={styles.closeButton}
                onPress={() => setCalendarOpen(false)}
              >
                <Feather name="x" size={22} color={muted} />
              </Pressable>
            </View>
            <FlatList
              data={demoDays}
              keyExtractor={({ date }) => date.toISOString()}
              renderItem={({ item, index }) => (
                <Pressable
                  accessibilityRole="button"
                  accessibilityState={{ selected: days === 1 && firstDay === index }}
                  style={[styles.dateOption, days === 1 && firstDay === index && styles.selectedDate]}
                  onPress={() => chooseDate(index)}
                >
                  <Text style={styles.dateLabel}>{dateFormat.format(item.date)}</Text>
                  {days === 1 && firstDay === index && <Feather name="check" size={19} color={blue} />}
                </Pressable>
              )}
            />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1, backgroundColor: '#EDF2FC',
    backgroundImage: 'linear-gradient(150deg, #F3F6FF, #E8EFFB, #F0F4FD)',
  },
  list: { flex: 1 },
  content: { width: '100%', maxWidth: 520, alignSelf: 'center', paddingHorizontal: 15, paddingTop: 9, paddingBottom: 12 },
  intro: { overflow: 'hidden', borderRadius: 16 },
  headingRow: { flexDirection: 'row', gap: 8, paddingHorizontal: 4, marginBottom: 22 },
  headingCopy: { flex: 1, gap: 4 },
  title: { fontSize: 30, fontWeight: '800', color: ink, letterSpacing: -0.85 },
  subtitle: { fontSize: 14, lineHeight: 20, color: muted },
  calendarButton: { width: 48, height: 48, borderRadius: 15, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F9FBFF' },
  filters: {
    flexDirection: 'row', alignItems: 'stretch', gap: 3, borderRadius: 24, padding: 4, marginBottom: 8,
    backgroundColor: '#F8FAFE', borderWidth: 1, borderColor: '#FFFFFF',
  },
  filter: { flex: 1, minHeight: 42, alignItems: 'center', justifyContent: 'center', borderRadius: 20, paddingHorizontal: 2, paddingVertical: 4 },
  activeFilter: { backgroundColor: '#007CB7', backgroundImage: 'linear-gradient(135deg, #147EAF, #0074AE)' },
  filterLabel: { color: muted, fontSize: 12, fontWeight: '600', textAlign: 'center' },
  activeFilterLabel: { color: '#FFFFFF', fontWeight: '700' },
  dateButton: {
    flexDirection: 'row', alignSelf: 'flex-start', alignItems: 'center', gap: 9, minHeight: 43,
    paddingHorizontal: 12, paddingVertical: 5, backgroundColor: '#F8FAFE', borderRadius: 17, marginBottom: 12,
  },
  dateLabel: { fontSize: 14, color: ink, fontWeight: '600' },
  summaries: { flexDirection: 'row', gap: 8 },
  summary: {
    flex: 1, minHeight: 88, flexDirection: 'row', alignItems: 'flex-start', gap: 6, padding: 10,
    backgroundColor: '#F7F9FE', borderRadius: 16, borderWidth: 1, borderColor: '#FFFFFF',
  },
  summaryCopy: { flex: 1, gap: 3, zIndex: 1 },
  summaryLabel: { color: muted, fontSize: 12, lineHeight: 16 },
  average: { fontSize: 23, fontWeight: '800', color: ink, letterSpacing: -0.6 },
  sparkline: { position: 'absolute', right: 7, bottom: 6, width: 45, height: 25, opacity: 0.66 },
  sparkFill: { position: 'absolute', width: 9, bottom: 0, opacity: 0.18 },
  sparkLine: { position: 'absolute', height: 1.5 },
  section: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 17, marginBottom: 10, marginHorizontal: 3 },
  sectionTitle: { color: ink, fontSize: 17, fontWeight: '700' },
  demo: { marginLeft: 'auto', color: muted, fontSize: 11, backgroundColor: '#F5F8FE', paddingHorizontal: 7, paddingVertical: 3, borderRadius: 8 },
  row: {
    flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 49, paddingHorizontal: 10, paddingVertical: 6,
    marginBottom: 7, borderRadius: 15, backgroundColor: '#F8FAFE', borderWidth: 1, borderColor: '#FFFFFF',
  },
  pressed: { opacity: 0.68 },
  rowTime: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 6, paddingRight: 3, borderRightWidth: 1, borderRightColor: '#D6E2F0' },
  rowTimeText: { flex: 1 },
  time: { color: ink, fontSize: 13 },
  rowDate: { color: muted, fontSize: 10 },
  rowMetric: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: 4 },
  rowValue: { fontSize: 14, color: ink, fontWeight: '700' },
  modalBackdrop: { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: '#182C4A66' },
  modalCard: { width: '100%', maxWidth: 420, height: '70%', alignSelf: 'center', backgroundColor: '#F8FAFE', borderRadius: 21, padding: 14 },
  modalHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  closeButton: { width: 44, height: 44, justifyContent: 'center', alignItems: 'center' },
  dateOption: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 44, paddingHorizontal: 12, borderRadius: 12 },
  selectedDate: { backgroundColor: '#E1F0FC' },
});
