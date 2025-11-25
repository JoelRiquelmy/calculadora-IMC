import { useState } from "react";
import FormIMC from "./components/FormIMC";
import ResultadoIMC from "./components/ResultadoIMC";
import styles from "./App.module.css";

function App() {
  const [resultado, setResultado] = useState(null);

  const calcularIMC = (altura, peso) => {
    const alturaM = altura / 100;
    const imc = peso / (alturaM * alturaM);

    let classificacao = "";

    if (imc < 18.5) classificacao = "Magreza";
    else if (imc < 24.9) classificacao = "Normal";
    else if (imc < 29.9) classificacao = "Sobrepeso";
    else if (imc < 39.9) classificacao = "Obesidade";
    else classificacao = "Obesidade grave";

    setResultado({
      imc: imc.toFixed(2),
      classificacao,
    });
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.titulo}>Calculadora de IMC</h1>

      <FormIMC onCalcular={calcularIMC} />

      {resultado && <ResultadoIMC dados={resultado} />}
    </div>
  );
}

export default App;
