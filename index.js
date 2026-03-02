import 'dotenv/config'
import express from 'express'
import path from 'path'
import routes from './routes/index.mjs'

const app = new express()

//const PORT = process.env.PORT || 3000
app.set('PORT',process.env.PORT || 3000 )

app.set('views',path.resolve('./views'))
app.set('view engine','ejs')

app.use(express.static('public'))

app.use(express.urlencoded({extended:false}))
app.use('/',routes)
app.listen(app.get('PORT'),()=>console.log(`Server Ready at Port ${app.get('PORT')}`))
