import Form from "./Form"


const Button = ({ handleClear }) => {

    return (
        <div>
            <button type="submit">Enviar</button>
            <button type="button" onClick={handleClear}>
                Limpar
            </button>
        </div>
    )
}

export default Button