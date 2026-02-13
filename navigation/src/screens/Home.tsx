import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Button, View } from "react-native";
import { RootParamLsit } from "../../App";

type HomeNavigationProps = NativeStackNavigationProp<RootParamLsit, "Home">;


export function HomeScreen(){
    const navigation = useNavigation<HomeNavigationProps>();
    return(
    <View style={{flex:1, justifyContent:"center",alignItems:"center"}}>
        <Button title="Go To Splash" onPress={()=>{navigation.goBack()}}/>
        <View style={{marginVertical: 10}}>     </View>
                    <Button title="Go To Profile" 
                    onPress={()=>{
                        navigation.navigate("Profile", {userId:1, name:"Vikash"})}}/>
      </View>
    
    );
}