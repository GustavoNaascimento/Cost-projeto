import styles from './Loading.module.css'

function Loading() {
    return(
        <div className={styles.skelton_cont}>
            <h4></h4>
            <p>
                <span></span>
            </p>
            <p>
                <span></span>
            </p>
            <div className={styles.skelton_btn}>
                <div></div>
                <button></button>
            </div>
        </div>
    )
}

export default Loading