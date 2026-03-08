import { Text, View , StyleSheet} from "react-native";
import { Human } from "./components/Human/Human";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context"

export default function App() {
  return (
    <SafeAreaProvider>
    <SafeAreaView style={styles.container} edges={['top','left','right','bottom']}>
     <Text >he</Text>  
     <Text >he</Text>  
     <Text >he</Text>  
     <Text >he</Text>  
      <Human name="John" age={30} />
    </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
});
