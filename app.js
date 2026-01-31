import express from 'express'
import path from 'node:path'
import { fileURLToPath } from 'node:url';
import hbs from 'hbs';
import dotenv from 'dotenv'

dotenv.config()

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const port = process.env.PORT;

app.set('view engine', 'hbs');
hbs.registerPartials(path.join(__dirname, 'views', 'partials'));

app.use(express.static('public'));

//ruteo de paginas del servidor web
// app.get('/', (request, response) => {
    // response.send("Saludos programas");
// });

app.get('/', (request, response) => {
    response.render('home', {
        nombre: 'Fabiola Garcia Piana',
        titulo: 'Curso node'
    });
});

// app.get('/hola', (request, response) => {
    // response.send("Hola mundoooo");
// });

//app.get('/elements', (request, response) => {
    //response.sendFile(path.resolve(__dirname, 'elements.html'));
//});

app.get('/elements.html', (request, response) => {
    response.render('elements');
});

app.get('/elements', (request, response) => {
    response.render('elements');
});

app.get('/generic.html', (request, response) => {
    response.render('generic');
});

app.get('/generic', (request, response) => {
    response.render('generic');
});

app.get('/index.html', (request, response) => {
    response.render('home');
});

app.get('/index', (request, response) => {
    response.render('home');
});

// app.get('/index', (request, response) => {
    // response.sendFile(path.resolve(__dirname, 'public/index.html'));
// });

app.get(/.*/, (request, response) => {
    response.sendFile(path.resolve(__dirname, 'public/404.html'));
});

app.listen(port, () => {
    console.log("Escuchando ahora el puerto ", port);
});