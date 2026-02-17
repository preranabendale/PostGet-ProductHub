const express=require('express')
const app=express()
app.set('view engine', 'ejs') 

var url=require('url')
app.use(express.static('public/'))
app.use(express.urlencoded({ extended: true }))
app.get('/',(req,res)=>{
     res.render('home.ejs')
})
app.get('/dashborad',(req,res)=>{
    res.render('dashborad.ejs')
})

//for get method in form
// app.get('/saveform',(req,res)=>{

//     var urldata=url.parse(req.url,true)
//     console.log(urldata)
//     console.log(urldata.query)


//     const obj={data:urldata.query}
//     res.render('dashborad.ejs',obj)

// })

app.post('/saveform',(req,res)=>{
    const post=req.body;
     res.render('dashborad.ejs', { data:post });
     console.log(req.body)
})

app.use((req,res)=>{
    res.send("<h1>404 page not found</h1>")
})

const PORT=3000
const HOST='127.0.0.1'

app.listen(PORT,HOST,()=>{
    console.log(`server is running up...http://${HOST}:${PORT}`)
})



