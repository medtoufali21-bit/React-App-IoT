import Feather from '@expo/vector-icons/Feather';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { type ComponentProps, type ReactNode, useState } from 'react';
import {
  Alert, KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView,
  StyleSheet, Text, TextInput, View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BottomBar from '../components/BottomBar';
import { useProfile } from '../components/ProfileState';
import SensorIllustration from '../components/SensorIllustration';

const ink = '#181F32';
const muted = '#5E6E83';
const blue = '#007CB7';
const danger = '#B9273B';

type Icon = ComponentProps<typeof Feather>['name'];
type Field = 'name' | 'email';

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <Text accessibilityRole="header" style={styles.sectionTitle}>{title}</Text>
      <View style={styles.sectionCard}>{children}</View>
    </View>
  );
}

function MenuRow({ icon, label, last, onPress }: {
  icon: Icon;
  label: string;
  last?: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable accessibilityRole="button" style={({ pressed }) => [styles.row, pressed && styles.pressed]} onPress={onPress}>
      <View style={styles.iconSlot}><Feather name={icon} size={19} color={blue} /></View>
      <View style={[styles.rowBody, !last && styles.divider]}>
        <Text style={styles.rowLabel}>{label}</Text>
        <Feather name="chevron-right" size={17} color={muted} />
      </View>
    </Pressable>
  );
}

export default function Profil() {
  const router = useRouter();
  const { profile, updateProfile, resetProfile } = useProfile();
  const [field, setField] = useState<Field | null>(null);
  const [draft, setDraft] = useState('');
  const [error, setError] = useState('');
  const editingEmail = field === 'email';

  function openEditor(next: Field) {
    setDraft(profile[next]);
    setError('');
    setField(next);
  }

  function saveEditor() {
    if (!field) return;
    const value = draft.trim();
    if (!value || (field === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))) {
      setError(field === 'email' ? 'Saisissez une adresse e-mail valide.' : 'Saisissez votre nom.');
      return;
    }
    updateProfile({ [field]: value });
    setField(null);
  }

  function signOut() {
    Alert.alert('Se déconnecter', 'Retourner à l’écran de connexion ?', [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Se déconnecter',
        style: 'destructive',
        onPress: () => {
          resetProfile();
          router.dismissTo('/');
        },
      },
    ]);
  }

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style="dark" />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.intro}>
          <SensorIllustration large />
          <View style={styles.header}>
            <Text accessibilityRole="header" style={styles.title}>Profil</Text>
            <Text style={styles.subtitle}>Gérez votre compte et vos paramètres</Text>
          </View>
          <View style={styles.profileCard}>
            <View style={styles.avatarWrap}>
              <View style={styles.avatar}>
                <Feather name="user" color={blue} size={37} />
              </View>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Changer la photo de profil"
                style={({ pressed }) => [styles.camera, pressed && styles.pressed]}
                onPress={() => Alert.alert('Photo de profil', 'L’ajout d’une photo sera disponible avec le compte utilisateur.')}
              >
                <View style={styles.cameraBadge}><Feather name="camera" color="#FFFFFF" size={15} /></View>
              </Pressable>
            </View>
            <Text style={styles.name}>{profile.name}</Text>
            <Text style={styles.email}>{profile.email}</Text>
            <View style={styles.role}>
              <Feather name="user" color={blue} size={14} />
              <Text style={styles.roleLabel}>Utilisateur</Text>
            </View>
          </View>
        </View>

        <Section title="Informations du compte">
          <MenuRow icon="user" label="Modifier le profil" onPress={() => openEditor('name')} />
          <MenuRow icon="mail" label="Changer l’e-mail" onPress={() => openEditor('email')} />
          <MenuRow
            icon="lock"
            label="Changer le mot de passe"
            last
            onPress={() => Alert.alert('Changer le mot de passe', 'Cette action sera disponible une fois le service d’authentification connecté.')}
          />
        </Section>

        <Section title="À propos">
          <MenuRow
            icon="info"
            label="À propos de l’application"
            onPress={() => Alert.alert('IoT ReactApp', 'Application de suivi de la température et de l’humidité. Les mesures affichées proviennent d’une démonstration.')}
          />
          <MenuRow
            icon="help-circle"
            label="Aide & Support"
            last
            onPress={() => Alert.alert('Aide & Support', 'Ouvrez le Dashboard pour consulter les mesures ou Historique pour les filtrer par date.')}
          />
        </Section>

        <Pressable accessibilityRole="button" onPress={signOut} style={({ pressed }) => [styles.logout, pressed && styles.pressed]}>
          <Feather name="log-out" color={danger} size={20} />
          <Text style={styles.logoutText}>Se déconnecter</Text>
        </Pressable>
      </ScrollView>
      <BottomBar active="/profil" />

      <Modal visible={field !== null} onRequestClose={() => setField(null)} transparent animationType="fade">
        <KeyboardAvoidingView style={styles.backdrop} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <View style={styles.editor} accessibilityViewIsModal>
            <Text accessibilityRole="header" style={styles.editorTitle}>{editingEmail ? 'Changer l’e-mail' : 'Modifier le profil'}</Text>
            <Text style={styles.editorLabel}>{editingEmail ? 'Adresse e-mail' : 'Nom complet'}</Text>
            <TextInput
              accessibilityLabel={editingEmail ? 'Adresse e-mail' : 'Nom complet'}
              autoCapitalize={editingEmail ? 'none' : 'words'}
              autoCorrect={false}
              keyboardType={editingEmail ? 'email-address' : 'default'}
              value={draft}
              onChangeText={(value) => {
                setDraft(value);
                setError('');
              }}
              style={styles.input}
              returnKeyType="done"
              onSubmitEditing={saveEditor}
            />
            {error !== '' && <Text accessibilityRole="alert" style={styles.error}>{error}</Text>}
            <View style={styles.editorActions}>
              <Pressable accessibilityRole="button" style={styles.editorButton} onPress={() => setField(null)}>
                <Text style={styles.cancelLabel}>Annuler</Text>
              </Pressable>
              <Pressable accessibilityRole="button" style={[styles.editorButton, styles.save]} onPress={saveEditor}>
                <Text style={styles.saveLabel}>Enregistrer</Text>
              </Pressable>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1, backgroundColor: '#EDF2FC',
    backgroundImage: 'linear-gradient(150deg, #F3F6FF, #E8EFFB, #F0F4FD)',
  },
  scroll: { flex: 1 },
  content: { width: '100%', maxWidth: 520, alignSelf: 'center', paddingHorizontal: 15, paddingTop: 9, paddingBottom: 14, gap: 9 },
  intro: { overflow: 'hidden', borderRadius: 17, gap: 13 },
  header: { paddingHorizontal: 4, gap: 4 },
  title: { color: ink, fontSize: 30, letterSpacing: -0.85, fontWeight: '800' },
  subtitle: { color: muted, fontSize: 14 },
  profileCard: { alignItems: 'center', padding: 12, gap: 4, borderRadius: 18, borderWidth: 1, borderColor: '#FFF', backgroundColor: '#F8FAFE' },
  avatarWrap: { width: 73, height: 73, marginBottom: 4 },
  avatar: {
    flex: 1, borderRadius: 40, borderColor: '#FFF', borderWidth: 3, backgroundColor: '#D4EDFF',
    backgroundImage: 'linear-gradient(145deg, #E5F5FF, #B3DAFA)', justifyContent: 'center', alignItems: 'center',
  },
  camera: {
    position: 'absolute', right: -9, bottom: -6, width: 44, height: 44,
    justifyContent: 'center', alignItems: 'center',
  },
  cameraBadge: { width: 31, height: 31, borderRadius: 16, borderWidth: 2, borderColor: '#FFF', backgroundColor: blue, justifyContent: 'center', alignItems: 'center' },
  name: { color: ink, fontSize: 20, fontWeight: '800', textAlign: 'center' },
  email: { color: muted, fontSize: 13, textAlign: 'center' },
  role: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: '#DFF0FF', paddingHorizontal: 9, paddingVertical: 4, borderRadius: 13, marginTop: 3 },
  roleLabel: { color: blue, fontSize: 12, fontWeight: '700' },
  section: { backgroundColor: '#F2F6FD', borderRadius: 16, gap: 4, paddingTop: 6 },
  sectionTitle: { color: '#42526A', fontSize: 13, fontWeight: '700', paddingHorizontal: 10 },
  sectionCard: { backgroundColor: '#FAFBFE', borderRadius: 15, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'stretch', minHeight: 44, paddingHorizontal: 10 },
  iconSlot: { width: 35, justifyContent: 'center', alignItems: 'flex-start' },
  rowBody: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 4 },
  divider: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#C6D4E6' },
  rowLabel: { flex: 1, color: ink, fontSize: 14, fontWeight: '600' },
  pressed: { opacity: 0.66 },
  logout: {
    flexDirection: 'row', justifyContent: 'center', alignItems: 'center', padding: 9,
    gap: 8, minHeight: 46, borderRadius: 17, backgroundColor: '#FCEAEF', marginTop: 4,
  },
  logoutText: { color: danger, fontSize: 15, fontWeight: '700' },
  backdrop: { flex: 1, justifyContent: 'center', padding: 22, backgroundColor: '#182C4A66' },
  editor: { width: '100%', maxWidth: 420, alignSelf: 'center', borderRadius: 20, padding: 16, backgroundColor: '#F8FAFE', gap: 8 },
  editorTitle: { color: ink, fontSize: 18, fontWeight: '700' },
  editorLabel: { color: muted, fontSize: 13 },
  input: { color: ink, fontSize: 15, borderColor: '#CCD9EA', borderWidth: 1, borderRadius: 12, minHeight: 44, paddingHorizontal: 11, paddingVertical: 8 },
  error: { color: danger, fontSize: 13 },
  editorActions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 8 },
  editorButton: { paddingHorizontal: 12, minHeight: 44, justifyContent: 'center', borderRadius: 13 },
  save: { backgroundColor: blue },
  cancelLabel: { color: blue, fontWeight: '700' },
  saveLabel: { color: '#FFF', fontWeight: '700' },
});
