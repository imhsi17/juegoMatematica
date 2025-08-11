let correctas = 0;
let preguntasHechas = 0
const totalPreguntas = 10;

let results = document.getElementsByClassName('results')[0];
results.innerHTML = "";
results.style.display = 'none';

function generarEjercicio() {

    preguntasHechas++;
    let number1 = Math.floor(Math.random() * 20) + 1;
    let number2 = Math.floor(Math.random() * 20) + 1;

    if(number2>number1){
        let aux = number2;
        number2 = number1;
        number1 = aux;
    }
    
    let resultadoCorrecto = number1 - number2

    document.getElementById('number1').textContent = number1;
    document.getElementById('number2').textContent = number2;

    let opciones = [resultadoCorrecto];

    while (opciones.length < 3) {
        let cambio = Math.floor(Math.random() * 5) + 1;
        let nuevaOpcion = Math.random() < 0.5
            ? resultadoCorrecto + cambio
            : resultadoCorrecto - cambio;

        if (nuevaOpcion >= 0 && nuevaOpcion !== resultadoCorrecto && !opciones.includes(nuevaOpcion)) {
            opciones.push(nuevaOpcion);
        }
    }

    opciones = opciones.sort(() => Math.random() - 0.5);

    let responses = document.getElementsByClassName('responses')[0];
    responses.innerHTML = "";

    opciones.forEach((opcion, index) => {
        let boton = document.createElement('button');
        boton.textContent = opcion;
        boton.className = 'response';
        boton.onclick = () => validarRespuesta(opcion, resultadoCorrecto);
        responses.appendChild(boton);
    });
}

function validarRespuesta(opcion, respuestaCorrecta) {

    results.style.display = 'block';

    let img = document.createElement('img');

    if (opcion == respuestaCorrecta) {
        correctas++;
        img.src = './src/img/check.png';
        img.alt = 'check';
        img.className = 'result';
        results.appendChild(img);
    } else {
        img.src = './src/img/equis.png';
        img.alt = 'equis';
        img.className = 'result';
        results.appendChild(img);
    }

    if (preguntasHechas < totalPreguntas) {
        generarEjercicio();
    } else {
        reiniciarJuego();
    }
}

function reiniciarJuego() {

    let responses = document.getElementsByClassName('responses')[0];
    responses.innerHTML = "";

    let game = document.getElementsByClassName('game')[0];

    let p = document.createElement('p');
    p.textContent = `Acertaste ${correctas} preguntas.`;
    if (correctas === 1) {
        p.textContent = `Acertaste ${correctas} pregunta.`
    };
    p.className = 'message';

    let newDiv = document.createElement('div');
    newDiv.className = 'btn-reload';
    let boton = document.createElement('button');
    boton.textContent = 'Volver a jugar.'
    boton.addEventListener('click', () => {
        location.reload();
    });
    boton.className = 'reload';

    responses.appendChild(p);
    newDiv.appendChild(boton);
    game.appendChild(newDiv);
}

generarEjercicio();