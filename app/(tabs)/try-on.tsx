import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '@/constants/Colors';

export default function TryOnScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Try On</Text>
      <Text style={styles.subtitle}>Virtual try-on using your camera will appear here.</Text>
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
