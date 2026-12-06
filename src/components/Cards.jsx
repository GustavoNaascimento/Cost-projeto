import styles from './Cards.module.css'

import { IoTrashBin,  } from "react-icons/io5";
import { MdEdit } from "react-icons/md";
import { Link } from 'react-router';

function Cards({ id, name, budget, category, handleRemove }) {

    function remove(e) {
        e.preventDefault()
        handleRemove(id)
    }

    return(
        <div className={styles.card_project}>
            <h4>{name}</h4>
            <p>
                <span>Orçamento:</span> R${budget}
            </p>
            <p className={styles.category_text}>
                <span className={`${styles[category]}`}></span> {category}
            </p>
            <div className={styles.card_project_actions}>
                <Link to={`/project/${id}`}>
                    <MdEdit /> Editar
                </Link>
                <button onClick={remove}>
                    <IoTrashBin /> Excluir
                </button>
            </div>
        </div>
    )
}

export default Cards