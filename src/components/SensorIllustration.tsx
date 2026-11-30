import Feather from '@expo/vector-icons/Feather';
import { StyleSheet, View } from 'react-native';

export default function SensorIllustration({ large = false }: { large?: boolean }) {
  return (
    <View
      style={[art.scene, large && art.largeScene]}
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <View style={art.shelf} />
      <View style={[art.stem, art.leftStem]} />
      <View style={[art.stem, art.middleStem]} />
      <View style={[art.stem, art.rightStem]} />
      <View style={[art.leaf, art.leftLeaf]} />
      <View style={[art.leaf, art.middleLeaf]} />
      <View style={[art.leaf, art.rightLeaf]} />
      <View style={art.pot}><View style={art.rim} /></View>
      <View style={art.sensor}>
        <View style={art.sensorFace}>
          <Feather name="wifi" size={23} color="#F8FDFF" />
          <View style={art.sensorLight} />
        </View>
      </View>
    </View>
  );
}

const art = StyleSheet.create({
  scene: { position: 'absolute', bottom: 0, right: -10, width: 154, height: 170 },
  largeScene: { bottom: 15, transform: [{ scale: 1.23 }, { translateX: 6 }] },
  shelf: {
    position: 'absolute', bottom: 10, right: -8, width: 161, height: 24,
    borderTopLeftRadius: 21, backgroundColor: '#D9E7F2',
    backgroundImage: 'linear-gradient(180deg, #D6E6F1, #EAF1FB)',
  },
  stem: { position: 'absolute', bottom: 40, width: 3, borderRadius: 2, backgroundColor: '#65BD92' },
  leftStem: { right: 38, height: 51, transform: [{ rotate: '-24deg' }] },
  middleStem: { right: 30, height: 78, transform: [{ rotate: '-14deg' }] },
  rightStem: { right: 23, height: 93, transform: [{ rotate: '10deg' }] },
  leaf: { position: 'absolute', borderRadius: 46 },
  leftLeaf: {
    right: 47, top: 51, width: 24, height: 44, transform: [{ rotate: '-55deg' }],
    backgroundColor: '#B7EBCF', backgroundImage: 'linear-gradient(155deg, #D0F4E4, #A9DEBF)',
  },
  middleLeaf: {
    right: 28, top: 17, width: 36, height: 59, transform: [{ rotate: '-19deg' }],
    backgroundColor: '#A0DEBB', backgroundImage: 'linear-gradient(160deg, #C6F1DB, #87CFA9)',
  },
  rightLeaf: {
    right: 5, top: 4, width: 31, height: 66, transform: [{ rotate: '17deg' }],
    backgroundColor: '#90D5A9', backgroundImage: 'linear-gradient(145deg, #B9ECCF, #69C795)',
  },
  pot: {
    position: 'absolute', right: 8, bottom: 27, width: 40, height: 34,
    borderRadius: 5, borderBottomLeftRadius: 13, borderBottomRightRadius: 13,
    backgroundColor: '#D4E6F2', backgroundImage: 'linear-gradient(125deg, #F3FAFE, #AACCDC)',
    boxShadow: '0px 4px 7px rgba(81, 125, 155, 0.20)',
  },
  rim: { height: 5, borderRadius: 5, backgroundColor: '#F2F9FD' },
  sensor: {
    position: 'absolute', right: 55, bottom: 26, width: 65, height: 61,
    borderRadius: 19, padding: 4, backgroundColor: '#EEF7FC',
    backgroundImage: 'linear-gradient(145deg, #FFFFFF, #BBD7E5)',
    boxShadow: '0px 5px 9px rgba(78, 124, 150, 0.29)',
  },
  sensorFace: {
    flex: 1, borderRadius: 15, justifyContent: 'center', alignItems: 'center', gap: 4,
    backgroundColor: '#BBD9E7', backgroundImage: 'linear-gradient(145deg, #DCECF4, #A0C7DA)',
  },
  sensorLight: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#E0FFF0', boxShadow: '0px 0px 7px #4DE89C' },
});
