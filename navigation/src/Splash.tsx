import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp, NativeStackNavigatorProps } from "@react-navigation/native-stack";
import { Button, View } from "react-native";
import { RootParamLsit } from "../App";

type SplashNavigationProps = NativeStackNavigationProp<RootParamLsit,"Splash">;

export function SplashScreen(){
    const navigator = useNavigation<SplashNavigationProps>();
return(
    <View style={{flex:1, justifyContent:"center"}}>
        <Button title="Go To Home" onPress={()=>{navigator.navigate("Home")}}/>

    </View>
)

}