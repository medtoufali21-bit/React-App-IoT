import Feather from '@expo/vector-icons/Feather';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

const items = [
  { label: 'Accueil', icon: 'home', route: '/accueil' },
  { label: 'Historique', icon: 'clock', route: '/historique' },
  { label: 'Dashboard', icon: 'grid', route: '/dashboard' },
  { label: 'Profil', icon: 'user', route: '/profil' },
] as const;

type ActiveRoute = (typeof items)[number]['route'];

export default function BottomBar({ active }: { active: ActiveRoute }) {
  const router = useRouter();

  return (
    <View style={styles.bar} accessibilityRole="tablist">
      {items.map(({ label, icon, route }) => {
        const selected = active === route;
        return (
          <Pressable
            key={label}
            style={[styles.item, selected && styles.active]}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            onPress={() => {
              if (!selected) router.navigate(route);
            }}
          >
            <Feather name={icon} size={21} color={selected ? '#0078AE' : '#616F83'} />
            <Text style={[styles.label, selected && styles.activeLabel]}>{label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row', justifyContent: 'space-around', paddingHorizontal: 10, paddingVertical: 7,
    width: '100%', maxWidth: 520, alignSelf: 'center', backgroundColor: '#F8FAFE', borderRadius: 19,
  },
  item: { width: '24%', minHeight: 46, alignItems: 'center', justifyContent: 'center', gap: 3, paddingVertical: 4, borderRadius: 16 },
  active: { backgroundColor: '#E6F3FC' },
  label: { color: '#616F83', fontSize: 11, textAlign: 'center' },
  activeLabel: { color: '#0078AE', fontWeight: '700' },
});
