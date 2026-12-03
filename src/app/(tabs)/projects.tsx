import { Image, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { projects } from '../../constants/projects';
import { openLink } from '../../services/openLink';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';

export default function ProjectsScreen() {
  const project = projects[0];
  const { width } = useWindowDimensions();
  const shotWidth = Math.min(122, (Math.min(width, 430) - 48 - 32 - 18) / 2);
  const shotHeight = shotWidth * (279.58 / 122);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        <View style={styles.header}>
          <Text style={styles.eyebrow}>{project.type}</Text>
          <Text style={styles.title}>{project.name}</Text>
          <Text style={styles.subtitle}>
            Um fluxo mobile para abrir chamados de forma rápida, com localização e informações de contato.
          </Text>
        </View>

        <View style={styles.previewCard}>
          <View style={styles.previewHeader}>
            <Text style={styles.previewIndex}>01</Text>
            <Text style={styles.previewLabel}>Telas do aplicativo</Text>
          </View>
          <View style={styles.shots}>
            <View style={styles.shotWrap}>
              <Image
                source={require('../../../assets/images/projects/bat-sinal-home.jpg')}
                style={[styles.shot, { width: shotWidth, height: shotHeight }]}
              />
              <Text style={styles.shotCaption}>Entrada</Text>
            </View>
            <View style={styles.shotWrap}>
              <Image
                source={require('../../../assets/images/projects/bat-sinal-form.jpg')}
                style={[styles.shot, { width: shotWidth, height: shotHeight }]}
              />
              <Text style={styles.shotCaption}>Chamado</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Propósito</Text>
          <Text style={styles.body}>{project.objective}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contexto do projeto</Text>
          <Text style={styles.body}>{project.context}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Fluxo da aplicação</Text>
          {project.flow.map((step, index) => (
            <View key={step} style={styles.flowRow}>
              <Text style={styles.flowNumber}>{index + 1}</Text>
              <Text style={styles.flowText}>{step}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recursos implementados</Text>
          <View style={styles.featureGrid}>
            {project.features.map((feature) => (
              <View key={feature} style={styles.feature}>
                <View style={styles.featureDot} />
                <Text style={styles.featureText}>{feature}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tecnologias e aprendizados</Text>
          <View style={styles.tags}>
            {['React Native', 'Expo', 'TypeScript'].map((technology) => (
              <View key={technology} style={styles.tag}>
                <Text style={styles.tagText}>{technology}</Text>
              </View>
            ))}
          </View>
          {project.learnings.map((learning) => (
            <View key={learning} style={styles.learningRow}>
              <Text style={styles.learningMark}>—</Text>
              <Text style={styles.learningText}>{learning}</Text>
            </View>
          ))}
        </View>

        <Pressable
          style={styles.repository}
          onPress={() => openLink(project.repositoryUrl)}
        >
          <View>
            <Text style={styles.repositoryLabel}>Código-fonte</Text>
            <Text style={styles.repositoryText}>Abrir repositório no GitHub</Text>
          </View>
          <Text style={styles.repositoryArrow}>↗</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, width: '100%', maxWidth: 430, alignSelf: 'center', backgroundColor: colors.background },
  content: { paddingHorizontal: spacing.lg, paddingTop: 18, paddingBottom: 24, gap: 18 },
  header: { gap: 7 },
  eyebrow: { color: colors.blue, fontSize: 10, lineHeight: 14, fontWeight: '700', letterSpacing: 1.2 },
  title: { color: colors.text, fontSize: 30, lineHeight: 38, fontWeight: '700' },
  subtitle: { color: colors.muted, fontSize: 13, lineHeight: 19 },
  previewCard: { borderRadius: 20, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, overflow: 'hidden' },
  previewHeader: { height: 48, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', gap: 10, borderBottomWidth: 1, borderBottomColor: colors.border },
  previewIndex: { color: colors.blue, fontSize: 11, fontWeight: '700' },
  previewLabel: { color: colors.text, fontSize: 12, fontWeight: '600' },
  shots: { height: 312, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 18, backgroundColor: colors.surfaceAlt },
  shotWrap: { alignItems: 'center', gap: 8 },
  shot: { borderRadius: 12, borderWidth: 3, borderColor: colors.screenBorder },
  shotCaption: { color: colors.muted, fontSize: 10, lineHeight: 14 },
  section: { gap: 10 },
  sectionTitle: { color: colors.text, fontSize: 17, lineHeight: 23, fontWeight: '600' },
  body: { color: colors.muted, fontSize: 13, lineHeight: 20 },
  flowRow: { minHeight: 56, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 14, borderRadius: 12, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  flowNumber: { width: 24, height: 24, borderRadius: 12, backgroundColor: colors.surfaceRaised, color: colors.blue, textAlign: 'center', lineHeight: 24, fontSize: 11, fontWeight: '700' },
  flowText: { flex: 1, color: colors.muted, fontSize: 12, lineHeight: 18 },
  featureGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  feature: { width: '48%', minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 10, borderRadius: 10, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  featureDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.purple },
  featureText: { flex: 1, color: colors.muted, fontSize: 11, lineHeight: 15 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  tag: { height: 28, paddingHorizontal: 10, justifyContent: 'center', borderRadius: 7, backgroundColor: colors.surfaceRaised },
  tagText: { color: colors.purple, fontSize: 11, fontWeight: '600' },
  learningRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  learningMark: { color: colors.blue, fontSize: 12, lineHeight: 18 },
  learningText: { flex: 1, color: colors.muted, fontSize: 12, lineHeight: 18 },
  repository: { minHeight: 64, paddingHorizontal: 14, borderRadius: 12, backgroundColor: colors.blue, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  repositoryLabel: { color: colors.background, fontSize: 10, lineHeight: 14, fontWeight: '700' },
  repositoryText: { color: colors.background, fontSize: 13, lineHeight: 18, fontWeight: '600' },
  repositoryArrow: { color: colors.background, fontSize: 18 },
});
