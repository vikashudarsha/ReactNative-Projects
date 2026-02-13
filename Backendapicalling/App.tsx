import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, View } from 'react-native';
import { getUserById } from './api/UserAPI';
import axios from 'axios';
import { useEffect, useState } from 'react';

const URL = "https://fdcac3016b2c.ngrok-free.app";
const api = axios.create({

  baseURL: URL,

});

export default function App() {
  const [ws, setWs] = useState<WebSocket | null>(null);
  useEffect(() => {
    //HTTP -> ws
    //HTTPS -> wss://
    const socket = new WebSocket(
      "wss://fdcac3016b2c.ngrok-free.app/BackendAPI/user"
    );

    socket.onopen = () => {
      console.log("Connection Established");

    };

    socket.onmessage = (event) => {
      console.log("Received: " + event.data);
    };

    socket.onerror = (error) => {
      console.log("WebSocket error: " + error);
    };

    socket.onclose = () => {
      console.log("WebSocket closed");
    };

    setWs(socket);

    return () =>{
       socket.close();
    };
  },[]);

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <Button
        title='Get Data' 
        onPress={() => {
          if (ws) {
            ws.send("getUserData");
          }

        }} />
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
});
