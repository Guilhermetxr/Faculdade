import { createContext, useContext, useEffect, useState } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { addDoc, collection, deleteField, doc, onSnapshot, serverTimestamp, setDoc } from 'firebase/firestore'
import { auth, db } from '../firebase'

// Modelo no Firestore (um documento por utilizador):
//   users/{uid} = {
//     aulas:       { "<uc>/<aula>": Timestamp }           aulas concluídas
//     quizzes:     { "<uc>/m<n>": { melhor, ultima, data } }  percentagem 0–100
//     componentes: { "<uc>/<comp>": { nota, data, detalhe } } nota 0–20 (melhor tentativa)
//   }
//   users/{uid}/tentativas/{id}  histórico de todas as provas e quizzes

const Ctx = createContext(null)

const VAZIO = { aulas: {}, quizzes: {}, componentes: {} }

// Modo de demonstração (só em desenvolvimento, com VITE_DEMO=1): sem Firebase, dados em memória.
const DEMO = import.meta.env.DEV && import.meta.env.VITE_DEMO === '1'

export function ProgressoProvider({ children }) {
  const [user, setUser] = useState(undefined) // undefined = a verificar sessão
  const [dados, setDados] = useState(VAZIO)
  const [carregado, setCarregado] = useState(false)
  const [erro, setErro] = useState(null)

  useEffect(() => (DEMO ? setUser({ uid: 'demo', email: 'demo@local' }) : onAuthStateChanged(auth, setUser)), [])

  useEffect(() => {
    if (DEMO && user) { setCarregado(true); return }
    if (!user) {
      setDados(VAZIO)
      setCarregado(false)
      return
    }
    const ref = doc(db, 'users', user.uid)
    return onSnapshot(
      ref,
      (snap) => {
        const d = snap.data() || {}
        setDados({ aulas: d.aulas || {}, quizzes: d.quizzes || {}, componentes: d.componentes || {} })
        setCarregado(true)
        setErro(null)
      },
      (e) => {
        setErro(e)
        setCarregado(true)
      },
    )
  }, [user])

  const ref = () => doc(db, 'users', auth.currentUser.uid)

  const api = {
    user,
    dados,
    carregado,
    erro,

    marcarAula: (uc, aula, concluida) =>
      setDoc(ref(), { aulas: { [`${uc}/${aula}`]: concluida ? serverTimestamp() : deleteField() } }, { merge: true }),

    registarQuiz: async (uc, m, pct, respostas) => {
      const chave = `${uc}/m${m}`
      const anterior = dados.quizzes[chave]?.melhor ?? -1
      await setDoc(
        ref(),
        { quizzes: { [chave]: { melhor: Math.max(anterior, pct), ultima: pct, data: serverTimestamp() } } },
        { merge: true },
      )
      await addDoc(collection(db, 'users', auth.currentUser.uid, 'tentativas'), {
        tipo: 'quiz', uc, modulo: m, pct, respostas, data: serverTimestamp(),
      })
    },

    // Guarda sempre a tentativa no histórico; a pauta fica com a melhor nota.
    registarComponente: async (uc, comp, nota, detalhe = {}) => {
      const chave = `${uc}/${comp}`
      const anterior = dados.componentes[chave]?.nota ?? -1
      if (nota >= anterior) {
        await setDoc(ref(), { componentes: { [chave]: { nota, data: serverTimestamp(), detalhe } } }, { merge: true })
      }
      await addDoc(collection(db, 'users', auth.currentUser.uid, 'tentativas'), {
        tipo: 'componente', uc, comp, nota, detalhe, data: serverTimestamp(),
      })
      return { melhorou: nota >= anterior, anterior: anterior < 0 ? null : anterior }
    },

    // Trabalhos (autoavaliação): a nota registada é sempre a última avaliação.
    definirComponente: async (uc, comp, nota, detalhe = {}) => {
      await setDoc(ref(), { componentes: { [`${uc}/${comp}`]: { nota, data: serverTimestamp(), detalhe } } }, { merge: true })
      await addDoc(collection(db, 'users', auth.currentUser.uid, 'tentativas'), {
        tipo: 'trabalho', uc, comp, nota, detalhe, data: serverTimestamp(),
      })
    },

    limparComponente: (uc, comp) =>
      setDoc(ref(), { componentes: { [`${uc}/${comp}`]: deleteField() } }, { merge: true }),
  }

  if (DEMO) {
    const agora = new Date()
    const juntar = (secao, chave, valor) =>
      setDados((d) => {
        const s = { ...d[secao] }
        if (valor === undefined) delete s[chave]
        else s[chave] = valor
        return { ...d, [secao]: s }
      })
    api.marcarAula = async (uc, aula, ok) => juntar('aulas', `${uc}/${aula}`, ok ? agora : undefined)
    api.registarQuiz = async (uc, m, pct) =>
      juntar('quizzes', `${uc}/m${m}`, { melhor: Math.max(dados.quizzes[`${uc}/m${m}`]?.melhor ?? -1, pct), ultima: pct })
    api.registarComponente = async (uc, comp, nota, detalhe) => {
      const anterior = dados.componentes[`${uc}/${comp}`]?.nota ?? -1
      if (nota >= anterior) juntar('componentes', `${uc}/${comp}`, { nota, detalhe })
      return { melhorou: nota >= anterior, anterior: anterior < 0 ? null : anterior }
    }
    api.definirComponente = async (uc, comp, nota, detalhe) => juntar('componentes', `${uc}/${comp}`, { nota, detalhe })
  }

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>
}

export const useProgresso = () => useContext(Ctx)
