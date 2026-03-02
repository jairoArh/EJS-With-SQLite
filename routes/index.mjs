import expreess from 'express'
const ROUTES = new expreess.Router()

const data = [
  {"id":434,"name":"Maria Josefa"},
  {"id":535,"name":"Jose Maria"}
]

ROUTES.get('/',(req,res)=>{
 res.render('index',{"title":"Contenido con EJS","data":data})
})

ROUTES.get('/add',(req,res)=>{
  res.render('add-student',{"title":"Adicionar Estudiante"})
})

ROUTES.post('/add',(req,res)=>{
  const {id,name} = req.body
  data.push({"id":id,"name":name})
  res.redirect('/')
})

export default ROUTES