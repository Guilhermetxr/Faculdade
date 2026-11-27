import { useState } from 'react'
import { createUserWithEmailAndPassword, sendPasswordResetEmail, signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../firebase'
import { CURSO } from '../data/curso'

const MENSAGENS = {
  'auth/invalid-credential': 'O e-mail ou a palavra-passe não estão certos. Verifica e tenta outra vez.',
  'auth/invalid-email': 'Esse e-mail não parece válido.',
  'auth/missing-password': 'Escreve a palavra-passe.',
  'auth/weak-password': 'A palavra-passe tem de ter pelo menos 6 caracteres.',
  'auth/email-already-in-use': 'Já existe uma conta com esse e-mail. Usa "Entrar".',
  'auth/too-many-requests': 'Demasiadas tentativas. Espera uns minutos e tenta de novo.',
  'auth/network-request-failed': 'Sem ligação à Internet. Verifica a rede e tenta de novo.',
  'auth/operation-not-allowed': 'A criação de contas está desativada neste projeto.',
  'auth/admin-restricted-operation': 'A criação de contas está desativada neste projeto.',
}

export default function Entrar() {
  const [modo, setModo] = useState('entrar')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [info, setInfo] = useState('')
  const [aEnviar, setAEnviar] = useState(false)

  async function submeter(e) {
    e.preventDefault()
    setErro('')
    setInfo('')
    setAEnviar(true)
    try {
      if (modo === 'entrar') await signInWithEmailAndPassword(auth, email.trim(), senha)
      else await createUserWithEmailAndPassword(auth, email.trim(), senha)
    } catch (err) {
      setErro(MENSAGENS[err.code] || `Não foi possível continuar (${err.code}).`)
    } finally {
      setAEnviar(false)
    }
  }

  async function recuperar() {
    setErro('')
    if (!email.trim()) return setErro('Escreve o teu e-mail primeiro para receberes a ligação.')
    try {
      await sendPasswordResetEmail(auth, email.trim())
      setInfo('Enviámos uma ligação para redefinires a palavra-passe. Vê a tua caixa de correio.')
    } catch (err) {
      setErro(MENSAGENS[err.code] || `Não foi possível enviar (${err.code}).`)
    }
  }

  return (
    <div className="entrar">
      <div className="entrar-caixa">
        <div className="ficha-cab">
          <p className="ter">{CURSO.escola}</p>
          <h1 style={{ marginTop: 8 }}>{CURSO.nome}</h1>
        </div>
        <form className="pilha" onSubmit={submeter} noValidate>
          <h2 style={{ fontSize: 'var(--t-lg)' }}>{modo === 'entrar' ? 'Entrar' : 'Criar a tua conta'}</h2>
          <div className="campo">
            <label htmlFor="email">E-mail</label>
            <input id="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="campo">
            <label htmlFor="senha">Palavra-passe</label>
            <input
              id="senha" type="password" autoComplete={modo === 'entrar' ? 'current-password' : 'new-password'}
              value={senha} onChange={(e) => setSenha(e.target.value)}
            />
          </div>
          {erro && <p className="aviso mau" role="alert">{erro}</p>}
          {info && <p className="aviso info" role="status">{info}</p>}
          <button className="btn primario" style={{ width: '100%' }} disabled={aEnviar}>
            {aEnviar ? 'A verificar…' : modo === 'entrar' ? 'Entrar' : 'Criar conta'}
          </button>
          <div className="linha" style={{ justifyContent: 'space-between' }}>
            <button type="button" className="btn pequeno fantasma" onClick={() => setModo(modo === 'entrar' ? 'criar' : 'entrar')}>
              {modo === 'entrar' ? 'Criar conta' : 'Já tenho conta'}
            </button>
            {modo === 'entrar' && (
              <button type="button" className="btn pequeno fantasma" onClick={recuperar}>Esqueci-me da palavra-passe</button>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}
