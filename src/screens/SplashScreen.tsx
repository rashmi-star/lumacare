import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { Text } from '../components/Typography';

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <Image
        source={require('../../assets/lumacare-splash.png')}
        style={StyleSheet.absoluteFill}
        contentFit="cover"
        contentPosition="center"
        accessibilityLabel="A caregiver supporting an older adult"
      />
      <LinearGradient
        colors={['rgba(15,23,42,0.05)', 'rgba(15,23,42,0.08)', 'rgba(15,23,42,0.78)']}
        locations={[0, 0.52, 1]}
        style={StyleSheet.absoluteFill}
      />

      <View style={styles.brandBlock}>
        <View style={styles.wordmark} accessibilityRole="header" accessibilityLabel="LumaCare heart">
          <Text style={styles.brand}>LumaCare</Text>
          <Ionicons name="heart" size={30} color="#FFFFFF" style={styles.heart} />
        </View>
        <Text style={styles.tagline}>Care, coordinated with confidence.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  brandBlock: {
    position: 'absolute',
    left: 28,
    right: 28,
    bottom: 68,
  },
  wordmark: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  brand: {
    color: '#FFFFFF',
    fontSize: 42,
    fontWeight: '800',
    letterSpacing: -1.5,
  },
  heart: {
    marginLeft: 8,
    marginTop: 5,
  },
  tagline: {
    color: 'rgba(255,255,255,0.86)',
    fontSize: 15,
    fontWeight: '500',
    marginTop: 8,
    letterSpacing: 0.1,
  },
});
