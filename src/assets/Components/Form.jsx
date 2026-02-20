import Button from './Button'
import './form.css'
import { useState } from 'react'

const Form = () => {

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [bio, setBio] = useState("")
    const [role, setRole] = useState("user")
    const [data, setData] = useState("")
    const [tel, setTel] = useState("")
    const [pais, setPais] = useState("")
    const [senha, setSenha] = useState("")
    const [sobre, setSobre] = useState("")
    const [termos, setTermos] = useState(false)
    const [erro, setErro] = useState("")
    const [sucesso, setSucesso] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()
        setErro("")
        setSucesso(false)

        // Validação dos termos
        if (!termos) {
            setErro("Você deve aceitar os termos de uso!")
            return
        }

        console.log({
            name,
            sobre,
            email,
            bio,
            role,
            data,
            tel,
            pais,
            senha,
            termos
        })

        setSucesso(true)
        handleClear()
    }

    const handleClear = () => {
        setName("")
        setSobre("")
        setEmail("")
        setBio("")
        setRole("user")
        setData("")
        setTel("")
        setPais("")
        setSenha("")
        setTermos(false)
    }

    return (
        <div>
            {erro && <p style={{ color: 'red' }}>{erro}</p>}
            {sucesso && <p style={{ color: 'green' }}>Formulário enviado com sucesso!</p>}
            
            <form onSubmit={handleSubmit}>

                <label htmlFor="name">Nome:</label>
                <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <label htmlFor="sobre">Sobrenome:</label>
                <input
                    type="text"
                    id="sobre"
                    value={sobre}
                    onChange={(e) => setSobre(e.target.value)}
                />

                <label htmlFor="email">Email:</label>
                <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <label htmlFor="data">Data de nascimento:</label>
                <input
                    type="date"
                    id="data"
                    value={data}
                    onChange={(e) => setData(e.target.value)}
                />

                <label htmlFor="tel">Telefone:</label>
                <input
                    type="tel"
                    id="tel"
                    placeholder="(00) 00000-0000"
                    pattern="\(\d{2}\)\s\d{4,5}-\d{4}"
                    value={tel}
                    onChange={(e) => setTel(e.target.value)}
                />

                <label>
                    País:
                    <select
                        value={pais}
                        onChange={(e) => setPais(e.target.value)}
                    >
                        <option value="">Selecione</option>
                        <option value="brasil">Brasil</option>
                        <option value="argentina">Argentina</option>
                        <option value="colombia">Colômbia</option>
                        <option value="franca">França</option>
                        <option value="italia">Itália</option>
                        <option value="eua">Estados Unidos</option>
                        <option value="canada">Canadá</option>
                        <option value="alemanha">Alemanha</option>
                        <option value="japao">Japão</option>
                        <option value="australia">Austrália</option>
                        <option value="camaroes">Camarões</option>
                        <option value="cabo-verde">Cabo Verde</option>
                        <option value="portugal">Portugal</option>
                        <option value="croacia">Croácia</option>
                    </select>
                </label>

                <label htmlFor="bio">Bio:</label>
                <textarea
                    id="bio"
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                />

                <label>
                    Função no Sistema:
                    <select
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                    >
                        <option value="admin">Admin</option>
                        <option value="user">Usuário</option>
                        <option value="editor">Editor</option>
                    </select>
                </label>

                <label htmlFor="senha">Senha:</label>
                <input
                    type="password"
                    id="senha"
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                    required
                    minLength={6}
                    maxLength={12}
                />

                <label>
                    <input
                        type="checkbox"
                        checked={termos}
                        onChange={(e) => setTermos(e.target.checked)}
                    />
                    Aceitar os termos de uso
                </label>

                <Button handleClear={handleClear} />

            </form>
        </div>
    )
}

export default Form