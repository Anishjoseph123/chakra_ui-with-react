import "./App.css";
import { ChakraProvider } from "@chakra-ui/react";
import CardApp from "./components/CardApp";
function App() {
  return (
    <div className="App">
      <ChakraProvider>
        <CardApp />
      </ChakraProvider>
    </div>
  );
}

export default App;
