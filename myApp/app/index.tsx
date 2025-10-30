import { Link, useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import service from './(tabs)/Utils/service';


export default function Home (){
    
    const router=useRouter();

    useEffect(()=>{
            checkUserAuth();
    },[])
    /**
     * Used to check User is already auth or not
     */
     const checkUserAuth=async()=>{
        const result=await service.getData('LoginScreen') 
        if(result!=='true'){
            router.replace('/(tabs)/Login/Login')
        }
    } 

    return (
    <View>
      <Text style={styles.text}>Welcome Home 🏠</Text>

     <Link href={"/details" as any} asChild>
        <Button title="Go to Details" />
      </Link>
    </View>
    )
}
const styles = StyleSheet.create({
     text: {
        fontSize:20
        
     }
})