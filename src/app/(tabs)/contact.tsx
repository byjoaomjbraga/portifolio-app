import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { profile } from '../../constants/profile';
import { openLink } from '../../services/openLink';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';

export default function ContactScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const submit = () => {
    const subject = encodeURIComponent(`Contato de ${name || 'site'}`);
    const body = encodeURIComponent(`${message}\n\nNome: ${name}\nEmail: ${email}`);
    openLink(`mailto:?subject=${subject}&body=${body}`);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        bounces={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Text style={styles.eyebrow}>CONTATO</Text>
          <Text style={styles.title}>Vamos conversar</Text>
          <Text style={styles.subtitle}>Conheça meu trabalho ou acompanhe minha trajetória profissional.</Text>
        </View>
        <View style={styles.form}>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Seu nome"
            placeholderTextColor={colors.muted}
            style={styles.input}
            autoCapitalize="words"
          />
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="Seu email"
            placeholderTextColor={colors.muted}
            style={styles.input}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <TextInput
            value={message}
            onChangeText={setMessage}
            placeholder="Como posso ajudar?"
            placeholderTextColor={colors.muted}
            style={[styles.input, styles.messageInput]}
            multiline
            textAlignVertical="top"
          />
          <Pressable
            style={[styles.submit, (!name || !email || !message) && styles.submitDisabled]}
            onPress={submit}
            disabled={!name || !email || !message}
          >
            <Text style={styles.submitText}>Enviar mensagem</Text>
            <Text style={styles.submitArrow}>↗</Text>
          </Pressable>
        </View>
        <View style={styles.linksCard}>
          <Text style={styles.linksTitle}>Redes sociais</Text>
          <Pressable style={styles.link} onPress={() => openLink(profile.links.github)}>
            <View>
              <Text style={styles.linkText}>GitHub</Text>
              <Text style={styles.linkDescription}>Projetos e código</Text>
            </View>
            <Text style={styles.arrow}>↗</Text>
          </Pressable>
          <Pressable style={styles.link} onPress={() => openLink(profile.links.linkedin)}>
            <View>
              <Text style={styles.linkText}>LinkedIn</Text>
              <Text style={styles.linkDescription}>Experiência profissional</Text>
            </View>
            <Text style={styles.arrow}>↗</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, width: '100%', maxWidth: 430, alignSelf: 'center', backgroundColor: colors.background },
  content: { paddingHorizontal: spacing.lg, paddingTop: 18, gap: 16 },
  header: { gap: 6 },
  eyebrow: { color: colors.blue, fontSize: 10, lineHeight: 14, fontWeight: '700', letterSpacing: 1.2 },
  title: { color: colors.text, fontSize: 24, lineHeight: 32, fontWeight: '700' },
  subtitle: { color: colors.muted, fontSize: 13, lineHeight: 19 },
  form: { gap: 10 },
  input: { height: 52, paddingHorizontal: 14, borderRadius: 10, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, color: colors.text, fontSize: 13 },
  messageInput: { height: 120, paddingTop: 14 },
  submit: { height: 52, paddingHorizontal: 14, borderRadius: 10, backgroundColor: colors.blue, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  submitDisabled: { opacity: 0.5 },
  submitText: { color: colors.background, fontSize: 13, fontWeight: '700' },
  submitArrow: { color: colors.background, fontSize: 18 },
  linksCard: { padding: 16, borderRadius: 16, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, gap: 8 },
  linksTitle: { color: colors.text, fontSize: 14, fontWeight: '600', marginBottom: 2 },
  link: { minHeight: 52, paddingHorizontal: 12, borderRadius: 9, backgroundColor: colors.surfaceRaised, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  linkText: { color: colors.text, fontSize: 12, fontWeight: '500' },
  linkDescription: { color: colors.muted, fontSize: 10, marginTop: 2 },
  arrow: { color: colors.blue, fontSize: 16 },
});
