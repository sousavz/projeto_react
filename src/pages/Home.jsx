import img1 from '../assets/img1.svg';
import styles from './Home.module.css';

export function Home() {
  return (
    <section className={styles.container}>
      <div className={styles.home_container}>
        <img src={img1} alt="Imagem ilustrando viagens" className={styles.image} />
        <h2>
          O seu próximo <span className={styles.destaque}>destino</span> pode estar aqui...
        </h2>
        <p className={styles.description}>
          Aqui você encontra uma seleção de <strong className={styles.bold}>pacotes completos</strong> para as suas férias!
        </p>
        <p className={styles.description}>
          No <strong>ConnectFlight</strong> você encontra pacotes de viagens nacionais e internacionais que incluem: passagens aéreas, hotéis, café da manhã, e até seguro viagem com <strong className={styles.bold}>preços arrasadores</strong>!
        </p>
        <p className={styles.description}>
          Se você ainda não tem um destino definido, confira nossa seção de ofertas.
        </p>
      </div>
    </section>
  );
}