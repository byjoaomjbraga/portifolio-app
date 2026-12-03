import { Image, Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { projects } from '../constants/projects';
import { openLink } from '../services/openLink';
import { colors } from '../theme/colors';

export function ProjectCard() {
  const project = projects[0];
  const { width } = useWindowDimensions();
  const availableWidth = Math.min(width, 430) - 48 - 32;
  const shotWidth = Math.min(122, (availableWidth - 18) / 2);
  const shotHeight = shotWidth * (279.58 / 122);

  return (
    <View style={styles.card}>
      <View style={styles.shots}>
        <Image
          source={require('../../assets/images/projects/bat-sinal-home.jpg')}
          style={[styles.shot, { width: shotWidth, height: shotHeight }]}
        />
        <Image
          source={require('../../assets/images/projects/bat-sinal-form.jpg')}
          style={[styles.shot, { width: shotWidth, height: shotHeight }]}
        />
      </View>
      <View style={styles.details}>
        <View style={styles.nameRow}>
          <Text style={styles.name}>{project.name}</Text>
          <Text style={styles.type}>{project.type}</Text>
        </View>
        <Text style={styles.description}>{project.description}</Text>
        <Text style={styles.tech}>{project.tech}</Text>
        <Pressable style={styles.button} onPress={() => openLink(project.repositoryUrl)}>
          <Text style={styles.buttonText}>Ver repositório</Text>
          <Text style={styles.arrow}>↗</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 20, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, overflow: 'hidden' },
  shots: { height: 312, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 18, backgroundColor: colors.surfaceAlt, paddingHorizontal: 16 },
  shot: { maxWidth: 122, borderRadius: 12, borderWidth: 3, borderColor: colors.screenBorder },
  details: { padding: 16, gap: 9 },
  nameRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  name: { color: colors.text, fontSize: 20, fontWeight: '600' },
  type: { color: colors.muted, fontSize: 9, fontWeight: '500' },
  description: { color: colors.muted, fontSize: 12, lineHeight: 17 },
  tech: { color: colors.purple, fontSize: 11, fontWeight: '500' },
  button: { height: 36, paddingHorizontal: 12, borderRadius: 9, backgroundColor: colors.surfaceRaised, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  buttonText: { color: colors.text, fontSize: 12, fontWeight: '500' },
  arrow: { color: colors.blue, fontSize: 16 },
});
