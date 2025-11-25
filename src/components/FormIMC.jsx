    import { useState } from "react";
    import styles from "./FormIMC.module.css";

    function FormIMC({ onCalcular }) {
    const [altura, setAltura] = useState("");
    const [peso, setPeso] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!altura || !peso) {
        alert("Preencha todos os campos!");
        return;
        }

        onCalcular(Number(altura), Number(peso));
    };

    return (
        <form className={styles.form} onSubmit={handleSubmit}>
        <input
            type="number"
            placeholder="Altura (cm)"
            value={altura}
            onChange={(e) => setAltura(e.target.value)}
            className={styles.input}
        />

        <input
            type="number"
            placeholder="Peso (kg)"
            value={peso}
            onChange={(e) => setPeso(e.target.value)}
            className={styles.input}
        />

        <button type="submit" className={styles.button}>
            Calcular
        </button>
        </form>
    );
}

export default FormIMC;
