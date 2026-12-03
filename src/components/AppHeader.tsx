import { StyleSheet, Text, View } from 'react-native';
import { profile } from '../constants/profile';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';

export function AppHeader() {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>Portfólio</Text>
      <Text style={styles.handle}>{profile.handle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { height: 45, paddingHorizontal: spacing.lg, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { color: colors.text, fontSize: 17, fontWeight: '600' },
  handle: { color: colors.muted, fontSize: 11, fontWeight: '500' },
});
