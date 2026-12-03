import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';

const fronts = [
  {
    number: '01',
    title: 'Arquitetura e desenvolvimento',
    description:
      'Planejamento e construção de sistemas, aplicações web e soluções personalizadas, com foco em organização, escalabilidade e manutenção.',
  },
  {
    number: '02',
    title: 'Experiência e interfaces digitais',
    description:
      'Desenvolvimento de interfaces responsivas, aplicações web e mobile, priorizando usabilidade, acessibilidade e consistência visual.',
  },
  {
    number: '03',
    title: 'Dados e integração de sistemas',
    description:
      'Modelagem e gerenciamento de bancos de dados, desenvolvimento de APIs e integração entre plataformas para manter informações organizadas e processos conectados.',
  },
] as const;

const technologies = [
  'Arquitetura',
  'Clean Architecture',
  'DDD',
  'SOLID',
  'Design Patterns',
  'Sistemas Distribuídos',
  'Testes Automatizados',
  'CI/CD',
  'Cloud Computing',
  'Infrastructure as Code',
  'Java',
  'TypeScript',
  'JavaScript',
  'React',
  'React Native',
  'PostgreSQL',
] as const;

const approach = [
  'Entendimento e planejamento',
  'Estruturação da solução',
  'Desenvolvimento',
  'Testes e validação',
  'Entrega e evolução',
] as const;

export default function AboutScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        <View style={styles.hero}>
          <Text style={styles.eyebrow}>Soluções digitais</Text>
          <Text style={styles.title}>Projetadas para evoluir.</Text>
          <Text style={styles.introduction}>
            Meu interesse pela programação vai além de escrever código: gosto de entender como os sistemas funcionam e como suas partes se conectam.
          </Text>
          <Text style={styles.introduction}>
            Grande parte do que busco no desenvolvimento está na combinação entre curiosidade, planejamento e prática. Gosto de experimentar, aprender com cada projeto e encontrar maneiras de tornar o software mais organizado, eficiente e fácil de evoluir.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Frentes de desenvolvimento</Text>
          {fronts.map((front) => (
            <View key={front.number} style={styles.frontCard}>
              <Text style={styles.frontNumber}>{front.number}</Text>
              <Text style={styles.frontTitle}>{front.title}</Text>
              <Text style={styles.frontDescription}>{front.description}</Text>
            </View>
          ))}
        </View>

        <View style={styles.technologiesCard}>
          {technologies.map((technology) => (
            <View key={technology} style={styles.technology}>
              <Text style={styles.technologyText}>{technology}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Uma abordagem orientada a resultados</Text>
          {approach.map((step, index) => (
            <View key={step} style={styles.step}>
              <Text style={styles.stepNumber}>{index + 1}</Text>
              <Text style={styles.stepText}>{step}</Text>
            </View>
          ))}
        </View>

        <View style={styles.quoteCard}>
          <Text style={styles.quoteMark}>“</Text>
          <Text style={styles.quote}>Projetar com clareza. Construir para evoluir.</Text>
          <Text style={styles.author}>João M.</Text>
          <Text style={styles.quoteDescription}>Qualidade, manutenção e evolução.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, width: '100%', maxWidth: 430, alignSelf: 'center', backgroundColor: colors.background },
  content: { paddingHorizontal: spacing.lg, paddingTop: 18, paddingBottom: 24, gap: 22 },
  hero: { gap: 10 },
  eyebrow: { color: colors.blue, fontSize: 10, lineHeight: 14, fontWeight: '700', letterSpacing: 1.2 },
  title: { color: colors.text, fontSize: 24, lineHeight: 32, fontWeight: '700' },
  introduction: { color: colors.muted, fontSize: 13, lineHeight: 20 },
  section: { gap: 10 },
  sectionTitle: { color: colors.text, fontSize: 18, lineHeight: 24, fontWeight: '600', marginBottom: 2 },
  frontCard: { padding: 16, borderRadius: 16, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, gap: 6 },
  frontNumber: { color: colors.blue, fontSize: 10, fontWeight: '700' },
  frontTitle: { color: colors.text, fontSize: 15, lineHeight: 20, fontWeight: '600' },
  frontDescription: { color: colors.muted, fontSize: 12, lineHeight: 18 },
  technologiesCard: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  technology: { paddingHorizontal: 9, height: 28, justifyContent: 'center', borderRadius: 7, backgroundColor: colors.surface },
  technologyText: { color: colors.muted, fontSize: 10, lineHeight: 14, fontWeight: '500' },
  step: { minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 14, borderRadius: 12, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  stepNumber: { color: colors.blue, fontSize: 13, fontWeight: '700' },
  stepText: { flex: 1, color: colors.text, fontSize: 12, lineHeight: 17, fontWeight: '500' },
  quoteCard: { padding: 18, borderRadius: 18, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  quoteMark: { color: colors.blue, fontSize: 34, lineHeight: 38 },
  quote: { color: colors.text, fontSize: 18, lineHeight: 24, fontWeight: '600' },
  author: { color: colors.text, fontSize: 12, marginTop: 12, fontWeight: '600' },
  quoteDescription: { color: colors.muted, fontSize: 11, marginTop: 2 },
});
