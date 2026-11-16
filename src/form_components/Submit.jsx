import styles from './Submit.module.css'

function Submit({ text, type }) {
    return (
        <div className={styles.btn}>
            <button value={type}>{text}</button>
        </div>
    )
}

export default Submit