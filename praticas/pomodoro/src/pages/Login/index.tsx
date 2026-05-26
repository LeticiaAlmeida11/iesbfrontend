import { useState } from 'react'
import styles from './styles.module.css'

export function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  function handleLogin(event: React.FormEvent) {
    event.preventDefault()

    if (username === 'admin' && password === '123456') {
      setMessage('Login realizado com sucesso!')
    } else {
      setMessage('Usuário ou senha inválidos')
    }
  }

  return (
    <div className={styles.container}>
      <form className={styles.card} onSubmit={handleLogin}>
        <h1>Login</h1>

        <label htmlFor="username">
          Usuário
        </label>

        <input
          id="username"
          type="text"
          value={username}
          onChange={(e) =>
            setUsername(e.target.value)
          }
        />

        <label htmlFor="password">
          Senha
        </label>

        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button type="submit">
          Entrar
        </button>

        <button
          type="button"
          onClick={() =>
            setMessage(
              'Cadastro em desenvolvimento'
            )
          }
        >
          Cadastre-se
        </button>

        <button
          type="button"
          onClick={() =>
            setMessage(
              'Recuperação de senha em desenvolvimento'
            )
          }
        >
          Esqueci minha senha
        </button>

        {message && <p>{message}</p>}
      </form>
    </div>
  )
}