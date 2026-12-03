import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { profile } from '../constants/profile';
import { openLink } from '../services/openLink';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';

export function ProfileHeader() {
  return (
    <View style={styles.profile}>
      <View style={styles.identity}>
        <Image
          source={require('../../assets/images/profile/profile.png')}
          style={styles.profileImage}
        />
        <View style={styles.identityText}>
          <Text style={styles.name}>{profile.name}</Text>
          <Text style={styles.role}>{profile.role}</Text>
          <View style={styles.socialLinks}>
            <Pressable onPress={() => openLink(profile.links.github)} hitSlop={8}>
              <Text style={styles.socialLink}>GitHub ↗</Text>
            </Pressable>
            <Pressable onPress={() => openLink(profile.links.linkedin)} hitSlop={8}>
              <Text style={styles.socialLink}>LinkedIn ↗</Text>
            </Pressable>
          </View>
        </View>
      </View>
      <Text style={styles.tagline}>{profile.tagline}</Text>
      <View style={styles.stack}>
        {profile.stack.map((row) => (
          <View key={row.join('-')} style={styles.tagsRow}>
            {row.map((tag) => (
              <View key={tag} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  profile: { paddingHorizontal: spacing.lg, paddingTop: 10, paddingBottom: 22, gap: 14 },
  identity: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  profileImage: { width: 72, height: 72, borderRadius: 22 },
  identityText: { flex: 1, gap: 2 },
  name: { color: colors.text, fontSize: 26, lineHeight: 36, fontWeight: '600', letterSpacing: -0.8 },
  role: { color: colors.muted, fontSize: 12, lineHeight: 17 },
  socialLinks: { marginTop: 1, flexDirection: 'row', gap: 16 },
  socialLink: { color: colors.blue, fontSize: 11, lineHeight: 15, fontWeight: '500' },
  tagline: { color: colors.muted, fontSize: 14, lineHeight: 20 },
  stack: { gap: 6 },
  tagsRow: { flexDirection: 'row', gap: 6 },
  tag: { height: 24, paddingHorizontal: 10, justifyContent: 'center', alignItems: 'center', borderRadius: 7, backgroundColor: colors.surface },
  tagText: { color: colors.muted, fontSize: 11, lineHeight: 15, fontWeight: '500' },
});
