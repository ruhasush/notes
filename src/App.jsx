import { useState, useEffect } from 'react'
import './App.css'
import {Button, Card, IconButton, TextareaAutosize, TextField} from "@mui/material";
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import AddBoxIcon from '@mui/icons-material/AddBox';
import EditIcon from '@mui/icons-material/Edit';
import ClearIcon from '@mui/icons-material/Clear';

const getNotes = () => {
  try {
    const saved = localStorage.getItem('notes')
    return saved
      ? JSON.parse(saved)
      : [{ id: Date.now(), title: 'Первая заметка', content: 'Ваш текст' }]
  } catch {
    return []
  }
}

function App() {
  const [note, setNote] = useState({
    title: '',
    content: '',
  });
  const [editId, setEditId] = useState(null);
  const [notes, setNotes] = useState(getNotes);

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes))
  }, [notes])

  const deleteNote = (id) => {
    if (!window.confirm ('Вы уверены?')) {
      return
    }
    
    if (editId === id) cancelEdit()
    setNotes(notes.filter(note => note.id !== id))
  }

  const saveNote = () => {
    if (!note.title.trim() || !note.content.trim()) return

    if (editId) {
      if (!window.confirm('Вы уверены?')) {
        return
      }

      setNotes(notes.map(item => 
        item.id === editId ? { ...item, ...note } : item
      ))
      setEditId(null)
    } else {
      const newNote = { id: Date.now(), ...note }
      setNotes([...notes, newNote])
    }

    setNote({
      title: '',
      content: '',
    })
  }

  const startEdit = (item) => {
    setEditId(item.id)
    setNote({
      title: item.title,
      content: item.content,
    })
  }

  const cancelEdit = () => {
    if (editId &&!window.confirm ('Отменить?')){
      return 
    }

    setEditId(null)
    setNote({
      title: '',
      content: '',
    });
  }
  

  return (
    <div className="app">
      <h1> Заметки</h1>

      <h3>{editId ? 'Редактирование' : 'Новая заметка'}</h3>
      
      <div className="input-section">
        <TextField
          style={{width: 200}}
          value={note.title}
          size={"small"}
          onChange={(e) => setNote((prev) => ({...prev, title: e.target.value}))}
          placeholder="Заголовок"
        />

        <TextareaAutosize
          style={{minWidth: 200, maxWidth: 200}}
          value={note.content}
          onChange={(e) => setNote((prev) => ({...prev, content: e.target.value}))}
          placeholder="Текст..."
          minRows={3}
        />

        <Button
          size="small"
          variant="text"
          onClick={saveNote}
          startIcon={ editId ? <CheckBoxIcon/> : <AddBoxIcon/>}
        >
          {editId ? "Сохранить изменения" : " Добавить"}
        </Button>

        {editId &&
          <Button
            onClick={cancelEdit}
            color="warning"
          >
            Отмена
          </Button>
        }

        {notes.map(note => (
          <Card key={note.id} style={{minWidth: 200, maxWidth: 500}} variant="outlined">
            <h3>{note.title}</h3>
            <p style={{overflowWrap: 'anywhere'}}>{note.content}</p>
            <div className="actions">
              <IconButton
                onClick={() => startEdit(note)}
              >
                <EditIcon/>
              </IconButton>

              <IconButton
                onClick={() => deleteNote(note.id)}
              >
                <ClearIcon/>
              </IconButton>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default App
