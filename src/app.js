//main work is to create server

const express = require("express")
const noteModel = require("./models/note.model")

const app = express()

app.use(express.json())

/*


const notes = []

 // POST / notes

 app.post('/notes',(req,res) => {
    console.log(req.body)
}) 

    app.post ('/notes', (req,res) => {

        notes.push(req.body)

        res.status(201).json({
            message: "note created successfully."
        })
    })

// GET / notes

    app.get ('/notes', (req,res) => {
        res.status(200).json({
            message: "note fetched sucessfully",
            notes: notes
        })
    })

// delete / notes:index

    app.delete('/notes/:index', (req,res) => {
        const index = req.params.index

        delete notes [ index ]

        res.status(200).json ({
            message: "note deleted sucessfully."
        })
    })

// patch

    app.patch('/notes/:index', (req,res) => {
        const index = req.params.index
        const description = req.body.description

        notes[ index ].description = description

        res.status(200).json({
            message:"note updated sucessfully."
        })
    })
        

    */
   
    app.post("/notes", async (req, res) => {

        const data = req.body
        await noteModel.create({
            title: data.title,
            description: data.description,

        })
        res.status(201).json({
            message: "Note Created"
        })
    })

    app.get("/notes", async (req, res) => {
        
        const notes = await noteModel.find()

        res.status(200).json({
            message: "Notes fetched Sucessfully.",
            notes: notes
        })
    })

module.exports = app