import { useRouter } from 'expo-router';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import loginBg from '../../assets/images/Bg.jpg';
import Colors from '../Utils/Colors';
import client from '../Utils/KindeConfig';
import service from '../Utils/service';

export default function LoginScreen() {
  const router = useRouter();

  const handleSignIn = async () => {
    try {
      const token = await client.login(); // ✅ now works correctly
      if (token) {
        await service.storeData('login', 'true');
        router.replace('/');
      }
    } catch (error) {
      console.error('Login error:', error);
    }
  };

  return (
    <View style={{ display: 'flex', alignItems: 'center' }}>
      <Image source={loginBg} style={styles.bgImage} />

      <View
        style={{
          backgroundColor: Colors.PRIMARY,
          width: '100%',
          height: '100%',
          padding: 20,
          marginTop: -30,
          borderTopLeftRadius: 30,
          borderTopRightRadius: 30,
        }}
      >
        <Text
          style={{
            fontSize: 25,
            fontWeight: 'bold',
            textAlign: 'center',
            color: Colors.WHITE,
          }}
        >
          Personal Budget Planner
        </Text>

        <Text
          style={{
            fontSize: 18,
            textAlign: 'center',
            color: Colors.WHITE,
            marginTop: 20,
          }}
        >
          Stay on Track, Event by Event: Your Personal Budget Planner App!
        </Text>

        <TouchableOpacity style={styles.button} onPress={handleSignIn}>
          <Text style={{ textAlign: 'center', color: Colors.PRIMARY }}>
            Login / Sign Up
          </Text>
        </TouchableOpacity>

        <Text style={{ fontSize: 10, color: Colors.WHITE, marginTop: 10 }}>
          * By logging in / signing up, you agree to our Terms and Conditions.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bgImage: {
    width: 200,
    height: 400,
    marginTop: 70,
    borderWidth: 5,
    borderRadius: 20,
    borderColor: Colors.BLACK,
  },
  button: {
    backgroundColor: Colors.WHITE,
    padding: 15,
    paddingHorizontal: 5,
    borderRadius: 99,
    marginTop: 30,
  },
});
