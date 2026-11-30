import Feather from '@expo/vector-icons/Feather';
import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';

const readings = {
  Temperature: { values: [33.6, 32.3, 31.1, 29.7], min: 26.4, max: 36, unit: '°C', precision: 1 },
  Humidity: { values: [76, 80, 84, 88], min: 60, max: 100, unit: '%', precision: 0 },
};
const times = ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'];
const chartHeight = 112;
const lineColor = '#26ABD7';
const samplesPerInterval = 8;

export type Metric = keyof typeof readings;

export default function SensorChart({ metric }: { metric: Metric }) {
  const [width, setWidth] = useState(0);
  const [selected, setSelected] = useState(3);
  const { values, min, max, unit, precision } = readings[metric];
  const chartWidth = Math.max(0, width - 34);
  const interval = chartWidth / (times.length - 1);
  const yFor = (value: number) => (max - value) / (max - min) * chartHeight;
  const sampleCount = (values.length - 1) * samplesPerInterval;
  const points = Array.from({ length: sampleCount + 1 }, (_, index) => {
    const start = Math.min(Math.floor(index / samplesPerInterval), values.length - 2);
    const fraction = index / samplesPerInterval - start;
    const eased = (1 - Math.cos(fraction * Math.PI)) / 2;
    return { x: index / samplesPerInterval * interval, y: yFor(values[start] + (values[start + 1] - values[start]) * eased) };
  });
  const selectedX = selected * interval;
  const tooltipLeft = Math.max(0, Math.min(selectedX - 36, chartWidth - 72));
  const format = (value: number) => value.toFixed(precision);

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text accessibilityRole="header" style={styles.heading}>Today</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="About chart data"
          style={styles.more}
          onPress={() => Alert.alert('Demo readings', 'This chart shows sample readings at four-hour intervals.')}
        >
          <Feather name="more-horizontal" size={21} color="#65748A" />
        </Pressable>
      </View>

      <View style={styles.chart} onLayout={(event) => setWidth(event.nativeEvent.layout.width)}>
        {chartWidth > 0 && (
          <>
            <View style={[styles.plot, { width: chartWidth }]}>
              {Array.from({ length: 5 }, (_, index) => {
                const top = index * chartHeight / 4;
                return (
                  <View key={index} style={[styles.gridRow, { top }]}>
                    <Text style={styles.axisValue}>{format(max - index * (max - min) / 4)}</Text>
                  </View>
                );
              })}

              {points.slice(0, -1).map(({ x, y }, index) => {
                const next = points[index + 1];
                const dx = next.x - x;
                const dy = next.y - y;
                const length = Math.hypot(dx, dy);
                return (
                  <View key={index} pointerEvents="none" style={StyleSheet.absoluteFill}>
                    <View style={[styles.area, { left: x, top: y, width: dx + 0.5 }]} />
                    <View
                      style={[
                        styles.line,
                        {
                          left: x + dx / 2 - length / 2,
                          top: y + dy / 2 - 1,
                          width: length + 0.8,
                          transform: [{ rotate: `${Math.atan2(dy, dx)}rad` }],
                        },
                      ]}
                    />
                  </View>
                );
              })}

              <View pointerEvents="none" style={[styles.guide, { left: selectedX }]} />
              {values.map((value, index) => (
                <Pressable
                  key={index}
                  onPress={() => setSelected(index)}
                  accessibilityRole="button"
                  accessibilityState={{ selected: index === selected }}
                  accessibilityLabel={`${times[index]}, ${format(value)} ${unit}`}
                  style={[styles.pointTarget, { left: interval * index - 17, top: yFor(value) - 17 }]}
                >
                  <View style={[styles.point, index === selected && styles.selectedPoint]} />
                </Pressable>
              ))}

              <View pointerEvents="none" style={[styles.tooltip, { left: tooltipLeft }]}>
                <Text style={styles.tooltipTime}>{times[selected]}</Text>
                <Text style={styles.tooltipValue}>{format(values[selected])}{unit}</Text>
              </View>

              {times.map((time, index) => (
                <Text key={time} style={[styles.time, { left: interval * index - 20 }]}>{time}</Text>
              ))}
            </View>
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#F8FAFE', borderWidth: 1, borderColor: '#FFFFFF', borderRadius: 17, paddingHorizontal: 14, paddingBottom: 12 },
  header: { minHeight: 43, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  heading: { color: '#202634', fontSize: 15, fontWeight: '700' },
  more: { minWidth: 44, minHeight: 44, justifyContent: 'center', alignItems: 'center', marginRight: -8 },
  chart: { height: chartHeight + 56, marginLeft: 7 },
  plot: { height: chartHeight, marginTop: 34, borderRightWidth: 1, borderRightColor: '#CEDAEC' },
  gridRow: { position: 'absolute', left: 0, right: 0, borderTopWidth: 1, borderColor: '#DCE6F4' },
  axisValue: { position: 'absolute', left: '100%', marginLeft: 6, top: -7, color: '#5D6C82', fontSize: 10 },
  area: { position: 'absolute', bottom: 0, backgroundColor: '#DDF1FA' },
  line: { position: 'absolute', height: 2, backgroundColor: lineColor },
  guide: { position: 'absolute', top: 0, bottom: 0, borderLeftWidth: 1, borderColor: '#45B5DE', borderStyle: 'dashed' },
  pointTarget: { position: 'absolute', width: 34, height: 34, justifyContent: 'center', alignItems: 'center' },
  point: { width: 7, height: 7, borderRadius: 4, borderWidth: 1.5, borderColor: lineColor, backgroundColor: '#FFFFFF' },
  selectedPoint: { width: 12, height: 12, borderRadius: 6, borderWidth: 2 },
  tooltip: { position: 'absolute', top: -34, width: 72, borderRadius: 8, backgroundColor: '#007CAA', paddingVertical: 3, alignItems: 'center' },
  tooltipTime: { fontSize: 10, color: '#FFFFFF' },
  tooltipValue: { fontSize: 14, color: '#FFFFFF', fontWeight: '700' },
  time: { position: 'absolute', top: chartHeight + 7, width: 40, textAlign: 'center', color: '#5D6C82', fontSize: 10 },
});
