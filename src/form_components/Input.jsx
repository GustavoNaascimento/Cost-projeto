import styles from './Input.module.css'

function Input({ type, text, name, placeholder, handleoOnChange, value }) {
    return(
        <div className={styles.campo}>
            <label htmlFor={name}>{text}</label>
            <input
            type={type} 
            name={name}
            id={name}
            placeholder={placeholder}
            onChange={handleoOnChange}
            value={value}
            />
        </div>
    )
}

export default Input