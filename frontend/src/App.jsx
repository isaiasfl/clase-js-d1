import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <main style={{ padding: 24 }}>
      <h1>Clase 1: Contador</h1>
      <p>Valor actual: {count}</p>
      <button onClick={() => setCount((c) => c + 1)}>Sumar</button>
      <button onClick={() => setCount((c) => c - 1)}>Restar</button>
    </main>
  );
}

export default App;
