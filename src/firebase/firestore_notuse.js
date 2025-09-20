import { collection, addDoc, getDocs, updateDoc, doc, deleteDoc } from 'firebase/firestore'
import { db } from './firebase'

const notesCol = collection(db, 'notes')

export const addNote = (note) => addDoc(notesCol, note)
export const getNotes = () => getDocs(notesCol)
export const updateNote = (id, data) => updateDoc(doc(db, 'notes', id), data)
export const deleteNote = (id) => deleteDoc(doc(db, 'notes', id))