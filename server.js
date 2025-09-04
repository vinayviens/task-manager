const { error } = require("console");
const express = require("express");
const { title } = require("process");
const { compileFunction } = require("vm")
const app = express()
app.use(express.json());
const port = 3000

let tasks = [{ id: 1, title: "exploring js", completed: true },
{ id: 2, title: "going through", completed: false }
]

app.get("/", (req, res) => {
    res.send("hello from server js")
})
app.get("/task", (req, res) => {
    res.json(tasks)
})
app.post("/tasks", (req, res) => {
    const { title } = req.body
    const newtask = {
        id: tasks.length + 1,
        title: title,
        completed: false
    }
    tasks.push(newtask)
    res.json(newtask)
})
app.patch("/tasks/:id",(req,res)=>{
    const {id}= req.params
    const {title,completed} = req.body
    const task = tasks.find(t=>t.id === parseInt(id))
    if(!task){
        return res.status(404).json({error: "task not found"})
    }
    if(title != undefined) task.title = title
     if(completed != undefined) task.completed = completed
     res.json(task)
})
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`)
})