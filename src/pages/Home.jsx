import styles from './Home.module.css'
import Capa from '../assets/Capa.png'
import LinkBtn from '../layout/LinkBtn'

function Home() {
  return (
    <section className={styles.cont_home}>
      <h1>Bem-vindo ao <span className={styles.span_cont}>Costs</span></h1>
      <p>Gerencie seus projetos agora mesmo!</p>
      <LinkBtn to="/newproject" text="Criar projetos" />
      <img src={Capa} alt="Capa-imagem " className={styles.cont_img} />
    </section>
  )
}

export default Home