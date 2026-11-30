import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

const chartHeight = 112;
const blue = '#007DAF';
const purple = '#6244CC';
const columns = 5;

type Reading = { hour: string; temperature: number; humidity: number };

function Series({ values, min, max, step, color, fill }: {
  values: number[];
  min: number;
  max: number;
  step: number;
  color: string;
  fill: string;
}) {
  const y = (value: number) => chartHeight * (max - value) / (max - min);
  const pieces = 5;
  const pieceWidth = step / pieces;
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {values.slice(0, -1).flatMap((value, index) => {
        const top = y(value);
        const shift = y(values[index + 1]) - top;
        return Array.from({ length: pieces }, (_, piece) => {
          const x = index * step + piece * pieceWidth;
          const startY = top + shift * (1 - Math.cos(Math.PI * piece / pieces)) / 2;
          const endY = top + shift * (1 - Math.cos(Math.PI * (piece + 1) / pieces)) / 2;
          const length = Math.hypot(pieceWidth, endY - startY);
          return (
            <View key={index * pieces + piece} style={StyleSheet.absoluteFill}>
              <View style={[styles.fill, { left: x, top: startY, width: pieceWidth + 0.4, backgroundColor: fill }]} />
              <View style={[styles.stroke, {
                backgroundColor: color, left: x + (pieceWidth - length) / 2, top: (startY + endY) / 2 - 1,
                width: length + 0.6, transform: [{ rotate: `${Math.atan2(endY - startY, pieceWidth)}rad` }],
              }]} />
            </View>
          );
        });
      })}
    </View>
  );
}

export default function DashboardChart({ readings }: { readings: Reading[] }) {
  const [width, setWidth] = useState(0);
  const [selected, setSelected] = useState(6);
  const step = width / (readings.length - 1);
  const temperature = readings.map((reading) => reading.temperature);
  const humidity = readings.map((reading) => reading.humidity);
  const tooltipLeft = Math.max(0, Math.min(step * selected - 32, width - 64));

  return (
    <View style={styles.card}>
      <Text accessibilityRole="header" style={styles.heading}>Évolution des mesures</Text>
      <View style={styles.legend}>
        <View style={[styles.legendDot, { backgroundColor: blue }]} />
        <Text style={styles.legendText}>Température (°C)</Text>
        <View style={[styles.legendDot, { backgroundColor: purple }]} />
        <Text style={styles.legendText}>Humidité (%)</Text>
      </View>
      <View style={styles.chart}>
        <View style={styles.plot} onLayout={(event) => setWidth(event.nativeEvent.layout.width)}>
          {Array.from({ length: columns }, (_, index) => (
            <View key={index} style={[styles.grid, { top: index * chartHeight / (columns - 1) }]}>
              <Text style={[styles.axisLabel, styles.axisLeft]}>{(36 - index * 2.4).toFixed(1)}</Text>
              <Text style={[styles.axisLabel, styles.axisRight]}>{100 - index * 10}</Text>
            </View>
          ))}
          {width > 0 && (
            <>
              <Series values={humidity} min={60} max={100} step={step} color="#805FFB" fill="#E5DDFD" />
              <Series values={temperature} min={26.4} max={36} step={step} color="#079DDD" fill="#C7EBFA" />
              <View pointerEvents="none" style={[styles.guide, { left: selected * step }]} />
              {readings.map((reading, index) => {
                const tempY = chartHeight * (36 - reading.temperature) / (36 - 26.4);
                const humidityY = chartHeight * (100 - reading.humidity) / 40;
                return (
                  <Pressable
                    key={reading.hour}
                    style={[styles.target, { left: step * (index - 0.5), width: step }]}
                    accessibilityRole="button"
                    accessibilityState={{ selected: selected === index }}
                    accessibilityLabel={`${reading.hour}, ${reading.temperature.toFixed(1)} degrés, ${reading.humidity} pour cent d’humidité`}
                    onPress={() => setSelected(index)}
                  >
                    <View style={[styles.point, { top: tempY - 4, borderColor: blue }, selected === index && styles.activePoint]} />
                    <View style={[styles.point, { top: humidityY - 4, borderColor: purple }, selected === index && styles.activePoint]} />
                    {index % 2 === 0 && <Text style={styles.hour}>{reading.hour}</Text>}
                  </Pressable>
                );
              })}
              <View pointerEvents="none" style={[styles.tooltip, { left: tooltipLeft }]}>
                <Text style={styles.tooltipTime}>{readings[selected].hour}</Text>
                <Text style={[styles.tooltipValue, { color: blue }]}>{temperature[selected].toFixed(1)}°C</Text>
                <Text style={[styles.tooltipValue, { color: purple }]}>{humidity[selected]}%</Text>
              </View>
            </>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 12, borderRadius: 17, backgroundColor: '#F8FAFE', borderWidth: 1, borderColor: '#FFF' },
  heading: { color: '#181F32', fontSize: 16, fontWeight: '800' },
  legend: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', columnGap: 6, rowGap: 3, marginTop: 5 },
  legendDot: { width: 7, height: 7, borderRadius: 4 },
  legendText: { fontSize: 11, color: '#52647B', marginRight: 5 },
  chart: { paddingHorizontal: 27, paddingTop: 30, paddingBottom: 16 },
  plot: { height: chartHeight },
  grid: { position: 'absolute', left: 0, right: 0, borderTopWidth: 1, borderColor: '#D9E5F5' },
  axisLabel: { position: 'absolute', top: -6, width: 25, fontSize: 9 },
  axisLeft: { right: '100%', marginRight: 3, color: blue, textAlign: 'right' },
  axisRight: { left: '100%', marginLeft: 4, color: purple },
  fill: { position: 'absolute', bottom: 0 },
  stroke: { position: 'absolute', height: 2 },
  guide: { position: 'absolute', top: 0, bottom: 0, borderLeftWidth: 1, borderColor: '#7895B7', borderStyle: 'dashed' },
  target: { position: 'absolute', top: 0, bottom: 0, alignItems: 'center' },
  point: { position: 'absolute', width: 8, height: 8, borderRadius: 4, borderWidth: 1.5, backgroundColor: '#FFF' },
  activePoint: { width: 10, height: 10, borderRadius: 5, borderWidth: 2, transform: [{ translateY: -1 }] },
  hour: { position: 'absolute', top: chartHeight + 4, width: 34, textAlign: 'center', color: '#52647B', fontSize: 9 },
  tooltip: {
    position: 'absolute', top: -29, width: 64, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center',
    columnGap: 4, paddingVertical: 2, borderRadius: 7, backgroundColor: '#F5F8FE', borderWidth: 1, borderColor: '#DEE8F4',
  },
  tooltipTime: { width: '100%', textAlign: 'center', color: '#43536A', fontSize: 9 },
  tooltipValue: { fontSize: 9, fontWeight: '700' },
});
