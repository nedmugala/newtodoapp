const express = require('express')
const cors = require('cors')
const app = express();
const mongoose = require('mongoose')
const password = process.argv[2]
const url = `mongodb+srv://nedmugala_db_user:${password}@cluster0.crgyjmr.mongodb.net/?appName=Cluster0` 
mongoose.set('strictQuery', false)

mongoose.connect(url, {family:4})

const noteSchema = new mongoose.Schema({
    content : String,
    important : Boolean
})

const Note = mongoose.model('Profile', noteSchema)

noteSchema.set('toJSON', {
    transform: (document, returnedObject) => {
      returnedObject.id = returnedObject._id.toString()
      delete returnedObject._id
      delete returnedObject.__v
    }
  })


app.use(cors())
app.use(express.json())
app.use(express.static('dist'))

app.get('/', (req,res)=>{
    res.send('<h1> Hello World </h1>')
})
app.get('/notes', (req,res)=>{
    Note.find({}).then((notes)=>{
        console.log(notes)
        notes.forEach(item => {
             item.forEach(entry=> console.log(entry))
            
            
        })
        res.json(notes);
    })
    
})
app.get('/notes/:id', (req,res)=>{
    const id = req.params.id
    const note = notes.find(n=> n.id ===id)
    res.json(note)
})
app.post('/notes', (request, response)=>{
    const note = request.body
    notes.push(note)
    console.log(notes)
    console.log(note)
    response.json(note)
})

app.put('/notes/:id', (req, res) => {
    const id = req.params.id;
    const updatedNote = req.body
    
    const index = notes.findIndex(note => note.id === id);
    notes[index] = updatedNote
    note = notes[index]

    

    if (!note) {
        return res.status(404).json({ error: 'Note not found' });
    }

    res.json(note);
})

app.put('/edit/notes/:id', (req, res) => {
    const id = req.params.id
    const updatedNote = req.body
    console.log(updatedNote);
    

    const index = notes.findIndex(note => note.id === id);

    if (index === -1) {
        return res.status(404).json({ error: 'Note not found' });
    }

    notes[index] = updatedNote;

    res.json(updatedNote);
})

app.delete('/notes/:id', (req, res) => {
    const id = req.params.id;

    const index = notes.findIndex(note => note.id === id);

    if (index === -1) {
        return res.status(404).json({ error: 'Note not found' });
    }

    notes.splice(index, 1);

    res.status(204).end();
});

const PORT = process.env.PORT || 3000

app.listen(PORT, ()=>{
    console.log(`app running on port http://localhost:${PORT}`)
})
