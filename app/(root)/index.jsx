import { SignedIn, SignedOut, useUser } from '@clerk/clerk-expo'
import { Link } from 'expo-router'
import { useState } from 'react'
import { Text, View ,Image, TouchableOpacity ,FlatList,Alert,RefreshControl} from 'react-native'
import { SignOutButton } from '@/component/SignOutButton'
import { useTransaction } from '../../hooks/useTransaction'
import { useEffect } from 'react'
import PageLoader from '../../component/PageLoader'
import { styles } from '../../constants/home.styles'
import { Ionicons } from "@expo/vector-icons"
import { useRouter } from 'expo-router'
import { TransactionItem } from '../../component/TransactionItem'
import { BalanceCard } from '../../component/BalanceCard'
import NoTransactionsFound from "../../component/NoTransactionComponent"

export default function Page() {
  const { user } = useUser()
  const router = useRouter();
  const [refreshing,setRefreshing] =useState(false)
  const {transactions,summary,loading,loadData,DeleteTransaction} =useTransaction(user.id)

  useEffect(()=>{
    loadData(user.id);
  },[loadData])

  const onRefresh=async()=>{
    setRefreshing(true)
    await loadData();
    setRefreshing(false)
  }

  if(loading&& !refreshing){
    return <PageLoader></PageLoader>
  }

  const handleDelete=(id)=>{
    Alert.alert("Delete Transaction","Are you sure you want to delete this transaction.",[
       {text:"Cancel",style:"cancel"},
       {text :"Delete" ,style:"destructive" ,onPress:()=>{DeleteTransaction(id)}}
    ])
  }
  return (
   <View style={styles.container}>
    <View style={styles.content}>
      {/*header*/}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Image source={require("../../assets/images/logo.png")} 
          style={styles.headerLogo} resizeMode='contain'></Image>
          <View style={styles.welcomeContainer}>
            <Text style={styles.welcomeText}>
              Welcome,
            </Text>
            <Text style={styles.usernameText}>{user?.emailAddresses[0]?.emailAddress.split("@")[0]}</Text>
          </View>
        </View>
        {/*right*/}
         <View style={styles.headerRight}>
          <TouchableOpacity style={styles.addButton} onPress={()=>router.push("/Create")}>
           <Ionicons name="add" size={20} color="#fff"/>
           <Text style={styles.addButtonText}>Add</Text>
            </TouchableOpacity> 
            <SignOutButton/>     
        </View>
      </View>
      <BalanceCard summary={summary}/>
      <View style={styles.transactionsHeaderContainer}>
        <Text style={styles.sectionTitle}>Recent Transaction</Text>
      </View>
      
    </View>
     <FlatList
        style={styles.transactionsList}
        contentContainerStyle={styles.transactionsListContent}
        data={transactions}
        renderItem={({ item }) => <TransactionItem item={item} onDelete={handleDelete} />}
        ListEmptyComponent={<NoTransactionsFound/>}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh}/>}
      />
   </View>
  )
}