
import { ClerkProvider } from '@clerk/clerk-expo'
import { tokenCache } from '@clerk/clerk-expo/token-cache'
import { SafeScreen } from "@/component/SafeScreen";
import { Slot } from "expo-router";
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {

  return <ClerkProvider tokenCache={tokenCache}>
    <SafeScreen>
        <Slot />
    </SafeScreen>
    <StatusBar style="light"/>
    </ClerkProvider> ;
}

