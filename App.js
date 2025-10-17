import React from 'react';
import { Image, StyleSheet, View, Text } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.header}>
          <Image
            source={require('./assets/EMSI.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.schoolName}>Student Card App{'\n'}EMSI CENTRE</Text>
        </View>

        <View style={styles.info}>
          <Text style={styles.label}>
            Nom : <Text style={styles.value}>Igoulalen</Text>
          </Text>
          <Text style={styles.label}>
            Prénom : <Text style={styles.value}>Amal</Text>
          </Text>
          <Text style={styles.label}>
            Année universitaire : <Text style={styles.value}>2025 / 2026</Text>
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center', // center vertically
    alignItems: 'center',      // center horizontally
    backgroundColor: '#f6f7fb',
    paddingTop: 0,
  },

  card: {
    alignItems: 'center',
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    width: 'auto',
    marginBottom: 16,
  },

  logo: {
    width: 110,
    height: 110,
  },

  schoolName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1f2937',
    letterSpacing: 1,
    marginLeft: 10,
  },

  info: {
    alignItems: 'flex-start', 
    gap: 8,
    width: 'auto',
  },

  label: {
    fontSize: 16,
    color: '#6b7280',
    fontWeight: '500',
  },

  value: {
    fontSize: 17,
    color: '#2563eb',
    fontWeight: 'bold',
  },
});
