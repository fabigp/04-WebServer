import { log } from "console";
import http from "http"

http.createServer((request, response) => {
    // response.write("Saludos programas !!!");
    const persona = {
        id: 1,
        nombre: "Fabiola"
    };
    // response.writeHead(200, {'Content-Type': 'application/json'});
    // response.write(JSON.stringify(persona));
    response.setHeader('Content-Disposition', 'attachment; filename="nombres.csv"');
    response.writeHead(200, {'Content-Type': 'application/csv'});
    response.write('id, nombre\n');
    response.write('1, Raul\n');
    response.write('2, Jose\n');
    response.write('3, Maria\n');
    response.write('4, Esteban\n');
    response.write('5, Edmundo\n');
    // console.log(response);

    response.end();
}).listen(8080);

console.log("Estamos escuchando el puerto 8080");