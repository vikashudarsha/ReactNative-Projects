//List View
import { StatusBar } from 'expo-status-bar';
import { Button, FlatList, StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Open up App.tsx to start working on your app!</Text>

       <FlatList data={[{name:'Sahan'},{name:'Kasun'},{name:'Gayan'}]} 
       renderItem={
        ({item})=>{

          return <Button title={item.name}/>;

        }
        }/>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title:{
 fontSize: 24,
 fontWeight: 'bold'

}
});
