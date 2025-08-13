import { NavigationContainer } from "@react-navigation/native";
// Make sure the file exists as 'navigation.js' or 'navigation/index.js' in the same directory.
// If the file is named differently (e.g., Navigation.js), update the import accordingly:
import Navigation from "./navigation/navigation"; // Import the navigation setup
import "./global.css";

function App() {
  return (
    <NavigationContainer>
      <Navigation />
    </NavigationContainer>
  );
}

export default App;
