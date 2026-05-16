import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '@/constants/Colors';

export default function AskAIScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ask AI</Text>
      <Text style={styles.subtitle}>Chat with your personal AI stylist here.</Text>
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
