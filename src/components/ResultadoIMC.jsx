import styles from "./ResultadoIMC.module.css";

function ResultadoIMC({ dados }) {
    return (
        <div className={styles.box}>
        <h2>Seu IMC: {dados.imc}</h2>
        <p>
            Classificação: <strong>{dados.classificacao}</strong>
        </p>
        </div>
    );
}

export default ResultadoIMC;
