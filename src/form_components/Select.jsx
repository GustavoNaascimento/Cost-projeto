import styles from './Select.module.css'

function Select({ text, name, option, handleoOnChange, value }) {
    return (
        <div className={styles.campo_select}>
            <label htmlFor={name}>{text}</label>
            <select name={name} id={name} onChange={handleoOnChange} value={value || ''}>
                <option value="">Selecione uma opção</option>
                {option.map((opt) => (
                    <option value={opt.id} key={opt.id}>{opt.name}</option>
                ))}
            </select>
        </div>
    )
}

export default Select