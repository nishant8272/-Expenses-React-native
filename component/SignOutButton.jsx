import { useClerk } from '@clerk/clerk-expo'
import { Text, TouchableOpacity,Alert } from 'react-native'
import { styles } from '../constants/home.styles'
import { Ionicons } from '@expo/vector-icons'
import { COLORS } from '../constants/colors'


export const SignOutButton = () => {
  // Use `useClerk()` to access the `signOut()` function
  const { signOut } = useClerk()
  const handleSignOut = async () => {
    Alert.alert("Logout","Are you sure you want to logout?",[
      {text:"Cancel" ,style:"cancel"},
      {text:"Logout",style:"destructive",onPress:signOut},
    ])
  }

  return (
    <TouchableOpacity onPress={handleSignOut} style={styles.logoutButton}>
     <Ionicons name="log-out-outline" size={22} color={COLORS.text}/>
    </TouchableOpacity>
  )
}