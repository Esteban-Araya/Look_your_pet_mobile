import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { Navigation } from './navigation/Navigation';
import { Singup } from './screens/Singup/singup';
export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <Navigation />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  
  },
});
