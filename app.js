// const express = require('express')
// const app = express()
// const port = 3000

// app.get('/' , (req, res) => {
//     res.send('Hello World')
// })


// app.listen(port, () => {
//     console.log(`ye port select kr rha hai ${port}`)
// })

//////////////////////////////////Part Two//////////////////////////////////////////////

//  const express = require('express')
// const app = express();


// app.use(express.static('public'));

// app.get('/', (req, res) => {
//     res.sendFile('index.html',  {root: 'public'});
// });

// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => {
//     console.log(`Server running on port ${PORT}`);
// });

//////////////////////////////////Part Three//////////////////////////////////////////////
//  const express = require('express')
// const app = express();
// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => {
//     console.log(`Server running on port ${PORT}`);


// app.get('/json', (req, res) => {
//     res.send([
//         {
//             name:'ali',
//             email:'abc@gmail.com'
//         },
//         {
//             name:'zaid',
//             email:'zaidi@gmail.com'
//         }
//     ]);
// });
// });

// app.get('/json-input', (req, res) => {
//     res.send(`<input type="text" placeholder="Enter Username">
//     <button>submit</button>`);
// });

// //////////////////////////////////Routing////////////////////////////////////26-Jul-2025//////////

// // app.post('/submit-data', (req, res) => {
// //     res.send('POST Request');
// // });

// // app.put('/update-data', (req, res) => {
// //     res.send('PUT Request');
// // });

// // app.delete('/delete-data', (req, res) => {
// //     res.send('Delete Request');
// // });

// // app.get('/res-download', (req, res) => {
// //     res.download('abc.txt');

// // });

// //////////////////////////////////Middleware Routing////////////////////////////////////26-Jul-2025//////////

// // const reqfilter=(req,resp,next)=>{
// //     if(req.query.key==4567){
// //         next()
// //     }
// //     else{
// //         resp.send("not auth")
// //     }
// // }

// // app.get('/filter', reqfilter,(req, res) => {
// //     res.send('heelo world');
// // });


// ///////////////////////////Mongo Connected////////////////////


// import express from 'express';
// import connectDB from './db.js';



// // Connect Database
// connectDB();

// app.get('/', (req, res) => res.send('Hello world!'));

// const port = process.env.PORT || 8082;

// app.listen(port, () => console.log(`Server running on port ${port}`));const express = require('express');
// import express from 'express';

// import connectDB from './db.js';

// const app = express();

// // Connect Database
// connectDB();

// app.get('/', (req, res) => res.send('Hello world!'));

// const port = process.env.PORT || 8082;

// app.listen(port, () => console.log(`Server running on port ${port}`));


//////////////////////////////CRUD with MVC////////////////////////////////////////////////////


import express from 'express';
import web from './routes/web.js'
import connectDB from './config/db.js';

const app = express();

connectDB();

app.use("/student",web)

//app.use("/EMPLOYE",emp)

const port = process.env.PORT || 8082;

app.listen(port, () => console.log(`Server running on port ${port}`));