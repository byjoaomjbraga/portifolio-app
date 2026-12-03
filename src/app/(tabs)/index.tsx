import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader } from '../../components/AppHeader';
import { ProfileHeader } from '../../components/ProfileHeader';
import { ProjectCard } from '../../components/ProjectCard';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        <AppHeader />
        <ProfileHeader />
        <View style={styles.projects}>
          <View style={styles.projectsTitleRow}>
            <Text style={styles.projectsTitle}>Projetos mobile</Text>
          </View>
          <ProjectCard />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, width: '100%', maxWidth: 430, alignSelf: 'center', backgroundColor: colors.background },
  content: { paddingBottom: 24 },
  projects: { paddingHorizontal: spacing.lg, paddingBottom: 24, gap: 14 },
  projectsTitleRow: { height: 27, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  projectsTitle: { color: colors.text, fontSize: 19, lineHeight: 27, fontWeight: '600' },
});
