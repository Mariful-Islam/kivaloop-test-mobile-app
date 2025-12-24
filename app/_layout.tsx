
import { Stack } from "expo-router";
import { AuthProvider } from '../context/AuthContext';
import "../global.css";


export default function RootLayout() {
  return (
    <AuthProvider>
      <Stack>
        
        <Stack.Screen name="(tabs)" options={{headerShown: false}} />
        <Stack.Screen name="login" options={{headerShown: false}}/>

        <Stack.Screen name="(shop)" options={{headerShown:false}} />

        <Stack.Screen name="login-shop" options={{headerShown:false}} />

      </Stack>
    </AuthProvider>
  )
}
