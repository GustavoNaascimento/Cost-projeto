import styles from './Cards.module.css'

import { IoTrashBin, } from "react-icons/io5";

function ServiceCard({ id, name, cost, description, handleRemove }) {

    function remove(e) {
        e.preventDefault()
        handleRemove(id, cost)
    }

    return (
        <div className={styles.cont_card}>
            <div className={styles.card_project}>
                <h4>{name}</h4>
                <p><span>Custo total</span> R${cost}</p>
                <p>{description}</p>
                <div className={styles.card_project_actions}>

                    <button onClick={remove}>
                        <IoTrashBin /> Excluir
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ServiceCard