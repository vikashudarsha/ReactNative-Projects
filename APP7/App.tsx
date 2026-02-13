import { StatusBar } from 'expo-status-bar';
import { Dimensions, KeyboardAvoidingView, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, Platform, View } from 'react-native';
import { MaterialIcons, FontAwesome5, Ionicons } from '@expo/vector-icons';

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView 
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === 'android' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'android' ? 64 : 0}
      >
        <ScrollView contentContainerStyle={styles.container}>
          {/* Header with icon */}
          <View style={styles.header}>
            <MaterialIcons name="contacts" size={32} color="#fff" />
            <Text style={styles.title1}>Contact Book</Text>
          </View>
          
          <View style={styles.formContainer}>
            <Text style={styles.title2}>Create a new Contact</Text>
            
            {/* Name Input with icon */}
            <View style={styles.inputContainer}>
              <Ionicons name="person-outline" size={24} color="#6366f1" style={styles.inputIcon} />
              <TextInput 
                style={styles.input} 
                placeholder='Full Name' 
                placeholderTextColor="#9ca3af"
              />
            </View>
            
            {/* Mobile Input with icon */}
            <View style={styles.inputContainer}>
              <FontAwesome5 name="phone-alt" size={20} color="#6366f1" style={styles.inputIcon} />
              <TextInput 
                style={styles.input} 
                placeholder='Mobile' 
                keyboardType='phone-pad' 
                placeholderTextColor="#9ca3af"
              />
            </View>
            
                 <Pressable style={({pressed}) => [
              styles.pressable,
              pressed && styles.pressablePressed
            ]}>
              <MaterialIcons name="add-circle" size={24} color="white" />
              <Text style={styles.pressableText}>Add Contact</Text>
            </Pressable>
          </View>

          <StatusBar style="light" />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#6366f1',
    paddingVertical: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  title1: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginLeft: 10,
  },
  formContainer: {
    paddingHorizontal: 20,
  },
  title2: {
    fontSize: 22,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 25,
    textAlign: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 15,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 15,
    color: '#1f2937',
  },
  pressable: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,
    width: '100%',
    borderRadius: 12,
    paddingVertical: 15,
    backgroundColor: '#6366f1',
    shadowColor: "#6366f1",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  pressablePressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
  pressableText: {
    fontSize: 18,
    color: 'white',
    fontWeight: '600',
    marginLeft: 10,
  },
});