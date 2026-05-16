import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '@/constants/Colors';

export default function LookbookScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lookbook</Text>
      <Text style={styles.subtitle}>Your saved outfits and inspiration will appear here.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.background,
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
});
