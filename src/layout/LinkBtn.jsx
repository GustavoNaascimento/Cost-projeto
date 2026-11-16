import { Link } from 'react-router'
import styles from './LinkBtn.module.css'

function LinkBtn({ to, text}) {
    return(
        <Link to={to} className={styles.btn_link}>
            {text} {'\u2192'}
        </Link>
    )
}

export default LinkBtn