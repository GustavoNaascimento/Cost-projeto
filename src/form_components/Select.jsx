import styles from './Select.module.css'

function Select({ text, name, option, handleoOnChange, value }) {
    return (
        <div className={styles.campo_select}>
            <label htmlFor={name}>{text}</label>
            <select name={name} id={name} onChange={handleoOnChange}>
                <option>Selecioone uma opção</option>
            </select>
        </div>
    )
}

export default Select