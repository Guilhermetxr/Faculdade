import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { initializeFirestore, persistentLocalCache, persistentSingleTabManager } from 'firebase/firestore'

// Configuração web do Firebase. Estes valores identificam o projeto e não são secretos:
// a proteção dos dados é feita pelas regras em firestore.rules.
const firebaseConfig = {
  apiKey: 'AIzaSyCGfSTDlmQXGjaGaCCf_WH1NTFQeuBbMDo',
  authDomain: 'faculdade-c1515.firebaseapp.com',
  projectId: 'faculdade-c1515',
  storageBucket: 'faculdade-c1515.firebasestorage.app',
  messagingSenderId: '299092079616',
  appId: '1:299092079616:web:f2add2ae24835b024b14e5',
  measurementId: 'G-7QR1PFR73Q',
}

export const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)

// Cache local: o progresso fica disponível sem rede e sincroniza quando a ligação volta.
export const db = initializeFirestore(app, {
  localCache: persistentLocalCache({ tabManager: persistentSingleTabManager() }),
})
