import { randomUUID } from "crypto"
import fs from "fs/promises"
import path from "path"

const temFirestore =
  !!process.env.FIREBASE_PROJECT_ID &&
  !!process.env.FIREBASE_CLIENT_EMAIL &&
  !!process.env.FIREBASE_PRIVATE_KEY

let firestorePromise

async function getFirestore() {
  if (!firestorePromise) {
    firestorePromise = (async () => {
      const { initializeApp, getApps, cert } = await import("firebase-admin/app")
      const { getFirestore } = await import("firebase-admin/firestore")

      if (!getApps().length) {
        initializeApp({
          credential: cert({
            projectId: process.env.FIREBASE_PROJECT_ID,
            clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
            privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, "\n"),
          }),
        })
      }
      return getFirestore()
    })()
  }
  return firestorePromise
}

const ARQUIVO_LOCAL = path.join(process.cwd(), ".data", "db.json")

async function lerLocal() {
  try {
    return JSON.parse(await fs.readFile(ARQUIVO_LOCAL, "utf8"))
  } catch {
    return { usuarios: [], comentarios: [], mensagens: [] }
  }
}

async function salvarLocal(db) {
  await fs.mkdir(path.dirname(ARQUIVO_LOCAL), { recursive: true })
  await fs.writeFile(ARQUIVO_LOCAL, JSON.stringify(db, null, 2))
}

function verificarAmbiente() {
  if (!temFirestore && process.env.NODE_ENV === "production" && process.env.VERCEL) {
    throw new Error(
      "Banco não configurado: defina FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL e FIREBASE_PRIVATE_KEY."
    )
  }
}

async function inserir(colecao, dados) {
  verificarAmbiente()
  const registro = { ...dados, criadoEm: new Date().toISOString() }

  if (temFirestore) {
    const db = await getFirestore()
    const ref = await db.collection(colecao).add(registro)
    return { id: ref.id, ...registro }
  }

  const db = await lerLocal()
  const novo = { id: randomUUID(), ...registro }
  db[colecao].push(novo)
  await salvarLocal(db)
  return novo
}

async function buscarPor(colecao, campo, valor) {
  verificarAmbiente()

  if (temFirestore) {
    const db = await getFirestore()
    const snap = await db.collection(colecao).where(campo, "==", valor).get()
    return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  }

  const db = await lerLocal()
  return db[colecao].filter(item => item[campo] === valor)
}

async function buscarPorId(colecao, id) {
  verificarAmbiente()

  if (temFirestore) {
    const db = await getFirestore()
    const doc = await db.collection(colecao).doc(id).get()
    return doc.exists ? { id: doc.id, ...doc.data() } : null
  }

  const db = await lerLocal()
  return db[colecao].find(item => item.id === id) ?? null
}

async function remover(colecao, id) {
  verificarAmbiente()

  if (temFirestore) {
    const db = await getFirestore()
    await db.collection(colecao).doc(id).delete()
    return
  }

  const db = await lerLocal()
  db[colecao] = db[colecao].filter(item => item.id !== id)
  await salvarLocal(db)
}

const maisRecentesPrimeiro = (a, b) => b.criadoEm.localeCompare(a.criadoEm)

export async function buscarUsuarioPorEmail(email) {
  const [usuario] = await buscarPor("usuarios", "email", email)
  return usuario ?? null
}

export const buscarUsuarioPorId = id => buscarPorId("usuarios", id)

export const criarUsuario = ({ nome, email, senhaHash }) =>
  inserir("usuarios", { nome, email, senhaHash })

export async function listarComentarios(slug) {
  const lista = await buscarPor("comentarios", "slug", slug)
  return lista.sort(maisRecentesPrimeiro)
}

export async function listarComentariosDoUsuario(usuarioId) {
  const lista = await buscarPor("comentarios", "usuarioId", usuarioId)
  return lista.sort(maisRecentesPrimeiro)
}

export const buscarComentario = id => buscarPorId("comentarios", id)

export const criarComentario = ({ slug, texto, usuarioId, autor }) =>
  inserir("comentarios", { slug, texto, usuarioId, autor })

export const removerComentario = id => remover("comentarios", id)

export const salvarMensagem = dados => inserir("mensagens", dados)

export const bancoEmUso = () => (temFirestore ? "Firestore" : "arquivo local (.data/db.json)")
