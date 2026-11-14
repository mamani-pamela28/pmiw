//Mamani Pamela y Azul Ojeda 
//Comision 3
// tpfinalparte2


let musica;

let imgFondoMenu;
let imgLogoMenu;

let imgFondoInstrucciones;
let imgObjeto1;
let imgObjeto2;
let imgObjeto3;

let escenarioSalida;
let escenarioPasillo;
let escenarioLlegada;

let imgMochila;
let imgAvionPapel;

let spritesCorrer = [];
let spritesSaltar = [];

let imgFondoVictoria;
let imgFondoDerrota;
let imgLogoVictoria;
let imgLogoDerrota;
let imgPoseVictoria;
let imgPoseDerrota;

let pantalla = 0;
let posicionCreditos = 0;

let personaje;
let juego;

let intentos = 0;

function preload() {

  musica = loadSound("data/musica.mp3");

  imgFondoMenu = loadImage("data/fondo.jpg");
  imgLogoMenu = loadImage("data/logo.png");

  imgFondoInstrucciones = loadImage("data/fondo1.png");

  imgObjeto1 = loadImage("data/objeto1.png");
  imgObjeto2 = loadImage("data/objeto2.png");
  imgObjeto3 = loadImage("data/objeto3.png");

  imgMochila = loadImage("data/mochila.png");
  imgAvionPapel = loadImage("data/aviondepapel.png");

  escenarioSalida = loadImage("data/escenario1.png");
  escenarioPasillo = loadImage("data/escenario2.png");
  escenarioLlegada = loadImage("data/escenario3.png");

  spritesCorrer[0] = loadImage("data/Cframe1.png");
  spritesCorrer[1] = loadImage("data/Cframe2.png");
  spritesCorrer[2] = loadImage("data/Cframe3.png");
  spritesCorrer[3] = loadImage("data/Cframe4.png");

  spritesSaltar[0] = loadImage("data/Sframe1.png");
  spritesSaltar[1] = loadImage("data/Sframe2.png");
  spritesSaltar[2] = loadImage("data/Sframe3.png");

  imgFondoVictoria = loadImage("data/fondo2.jpg");
  imgLogoVictoria = loadImage("data/logoVictoria.png");
  imgPoseVictoria = loadImage("data/Vpose.png");

  imgFondoDerrota = loadImage("data/fondo3.jpg");
  imgLogoDerrota = loadImage("data/logoDerrota.png");
  imgPoseDerrota = loadImage("data/Dpose.png");
}

function setup() {

  createCanvas(800, 400);

  juego = new Juego();
}


function draw() {

  if (pantalla == 0) {
    mostrarPortadaMenu();
  }

  else if (pantalla == 1) {
    mostrarInstrucciones();
  }

  else if (pantalla == 2) {
    mostrarCreditos();
  }

  else if (pantalla == 3) {
    juego.actualizar();
    juego.mostrar();
  }

  else if (pantalla == 4) {
    mostrarVictoria();
  }

  else if (pantalla == 5) {
    mostrarDerrota();
  }
}

// PANTALLA DE INICIO

function mostrarPortadaMenu() {

  imageMode(CORNER);
  image(imgFondoMenu, 0, 0, 800, 400);

  let latido = 1 + sin(frameCount * 0.05) * 0.05;

  imageMode(CENTER);

  let logoAncho = imgLogoMenu.width * 0.75 * latido;
  let logoAlto = imgLogoMenu.height * 0.75 * latido;

  image(imgLogoMenu, 400, 165, logoAncho, logoAlto);

  let anchoBoton = 180 * latido;
  let altoBoton = 55 * latido;

  rectMode(CENTER);

  stroke(255);
  strokeWeight(2);

  fill(220, 50, 100);
  rect(290, 320, anchoBoton, altoBoton, 10);
  rect(510, 320, anchoBoton, altoBoton, 10);

  fill(255);
  noStroke();

  textSize(22 * latido);
  textAlign(CENTER, CENTER);

  text("INICIO", 290, 320);
  text("CRÉDITOS", 510, 320);
}


// INSTRUCCIONES

function mostrarInstrucciones() {

  imageMode(CORNER);
  image(imgFondoInstrucciones, 0, 0, 800, 400);

  fill(0);
  noStroke();

  textFont("sans-serif");
  textAlign(CENTER, CENTER);

  textStyle(BOLD);
  textSize(28);
  text("¿CÓMO JUGAR?", 400, 32);

  textSize(17);
  text("UNA CARRERA CONTRA EL TIEMPO", 400, 65);

  textSize(19);
  text("CONTROLES", 220, 112);

  textStyle(NORMAL);
  textSize(17);

  text("↑  SALTAR", 220, 150);
  text("Nakamura avanza", 220, 180);
  text("automáticamente", 220, 202);

  textStyle(BOLD);
  textSize(19);
  text("OBSTÁCULOS", 580, 112);

  textStyle(NORMAL);
  textSize(17);

  text("Evitá las mochilas", 580, 150);
  text("y los aviones de papel", 580, 175);

  textStyle(BOLD);
  textSize(19);
  text("OBJETIVO", 400, 240);

  textStyle(NORMAL);
  textSize(17);

  text("Recolectá los seis objetos y llegá a la meta.", 400, 267);

  imageMode(CENTER);

  image(imgObjeto1, 300, 310, 42, 42);
  image(imgObjeto2, 400, 310, 42, 42);
  image(imgObjeto3, 500, 310, 42, 42);

  dibujarBotonesInstrucciones();
}


function dibujarBotonesInstrucciones() {

  rectMode(CENTER);

  stroke(255);
  strokeWeight(2);

  fill(220, 50, 100);
  rect(250, 365, 200, 45, 10);

  fill(50, 150, 100);
  rect(550, 365, 200, 45, 10);

  fill(255);
  noStroke();

  textAlign(CENTER, CENTER);
  textSize(16);

  text("VOLVER AL MENÚ", 250, 365);
  text("¡A JUGAR!", 550, 365);
}

// CRÉDITOS


function mostrarCreditos() {

  background(0);

  if (posicionCreditos < 850) {
    posicionCreditos += 0.5;
  }

  fill(255);
  noStroke();

  textAlign(CENTER, CENTER);

  textSize(30);
  text("CRÉDITOS", 400, 450 - posicionCreditos);

  textSize(22);
  text("Desarrollo", 400, 520 - posicionCreditos);

  textSize(18);
  text("Mamani Pamela y Azul Ojeda", 400, 560 - posicionCreditos);

  textSize(22);
  text("Juego adaptado por:", 400, 640 - posicionCreditos);

  textSize(18);
  text("Syundei (Mamani Pamela)", 400, 680 - posicionCreditos);

  textSize(22);
  text("Arte y personajes", 400, 760 - posicionCreditos);

  textSize(18);
  text("Mamani Pamela y Azul Ojeda", 400, 800 - posicionCreditos);

  textSize(22);
  text("Música", 400, 880 - posicionCreditos);

  textSize(18);
  text("One Piece - Nami's Theme", 400, 920 - posicionCreditos);

  textSize(24);
  text("¡Gracias por jugar!", 400, 1050 - posicionCreditos);

  dibujarBotonVolver();
}


function dibujarBotonVolver() {

  rectMode(CENTER);

  fill(220, 50, 100);
  stroke(255);
  strokeWeight(2);

  rect(400, 365, 180, 45, 10);

  fill(255);
  noStroke();

  textSize(16);
  textAlign(CENTER, CENTER);

  text("VOLVER AL MENÚ", 400, 365);
}


// PANTALLAS FINALES


function mostrarVictoria() {

  imageMode(CORNER);
  image(imgFondoVictoria, 0, 0, 800, 400);

  let latido = 1 + sin(frameCount * 0.05) * 0.05;

  imageMode(CENTER);

  image(imgLogoVictoria,400,100,imgLogoVictoria.width * 0.55 * latido,imgLogoVictoria.height * 0.55 * latido);

  image(imgPoseVictoria,400,220,imgPoseVictoria.width * 0.3,imgPoseVictoria.height * 0.3);

  dibujarTextoIntentos();
  dibujarBotonesFinales();
}


function mostrarDerrota() {

  imageMode(CORNER);
  image(imgFondoDerrota, 0, 0, 800, 400);

  let latido = 1 + sin(frameCount * 0.05) * 0.05;

  imageMode(CENTER);

  image(imgLogoDerrota,400,100,imgLogoDerrota.width * 0.55 * latido,imgLogoDerrota.height * 0.55 * latido);

  image(imgPoseDerrota,400,220,imgPoseDerrota.width * 0.3,imgPoseDerrota.height * 0.3);

  dibujarTextoIntentos();
  dibujarBotonesFinales();
}


function dibujarTextoIntentos() {

  fill(255);
  stroke(0);
  strokeWeight(3);

  textAlign(CENTER, CENTER);
  textSize(18);

  text("INTENTOS: " + intentos, 400, 295);
}


function dibujarBotonesFinales() {

  rectMode(CENTER);

  stroke(255);
  strokeWeight(2);

  fill(220, 50, 100);
  rect(290, 365, 180, 45, 10);

  fill(50, 150, 100);
  rect(550, 365, 200, 45, 10);

  fill(255);
  noStroke();

  textAlign(CENTER, CENTER);
  textSize(16);

  text("REINTENTAR", 290, 365);
  text("VOLVER AL MENÚ", 550, 365);
}


// CLASE NAKAMURA


class Nakamura {

  constructor() {

    this.x = 80;
    this.y = 278;

    this.ancho = 55;
    this.alto = 72;

    this.velocidadY = 0;

    this.gravedad = 0.8;
    this.fuerzaSalto = -16;

    this.enSuelo = true;
    this.saltando = false;

    this.indiceCorrer = 0;
    this.indiceSaltar = 0;

    this.contadorAnimacion = 0;
  }


  saltar() {

    if (this.enSuelo) {

      this.velocidadY = this.fuerzaSalto;

      this.enSuelo = false;
      this.saltando = true;

      this.indiceSaltar = 0;
      this.contadorAnimacion = 0;
    }
  }


  actualizar() {

    this.velocidadY += this.gravedad;
    this.y += this.velocidadY;

    if (this.y >= 278) {

      this.y = 278;
      this.velocidadY = 0;

      this.enSuelo = true;
      this.saltando = false;
    }

    this.contadorAnimacion++;

    if (this.saltando) {

      if (this.contadorAnimacion % 8 == 0) {

        this.indiceSaltar++;

        if (this.indiceSaltar >= spritesSaltar.length) {
          this.indiceSaltar = spritesSaltar.length - 1;
        }
      }

    } else {

      if (this.contadorAnimacion % 6 == 0) {

        this.indiceCorrer++;

        if (this.indiceCorrer >= spritesCorrer.length) {
          this.indiceCorrer = 0;
        }
      }
    }
  }


  mostrar() {

    imageMode(CENTER);

    if (this.saltando) {

      image(spritesSaltar[this.indiceSaltar],this.x,this.y + this.alto / 2,this.ancho,this.alto);

    } else {

      image(spritesCorrer[this.indiceCorrer],this.x,this.y + this.alto / 2,this.ancho,this.alto);
    }
  }
}

// CLASE OBSTÁCULO


class Obstaculo {

  constructor() {

    this.x = 800;

    let probabilidad = random(100);

    if (probabilidad < 45) {

      this.tipo = 0;
      this.imagen = imgMochila;

      this.y = 292;
      this.ancho = 52;
      this.alto = 58;

    } else if (probabilidad < 90) {

      this.tipo = 1;
      this.imagen = imgAvionPapel;

      this.y = 300;
      this.ancho = 58;
      this.alto = 40;

    } else {

      this.tipo = 2;
      this.imagen = imgAvionPapel;

      this.y = 230;
      this.ancho = 58;
      this.alto = 40;
    }

    this.puntoSumado = false;
  }


  actualizar(velocidadActual) {

    this.x -= velocidadActual;
  }


  mostrar() {

    imageMode(CORNER);

    image(this.imagen,this.x,this.y,this.ancho,this.alto);
  }


  colisiona(personaje) {

    if (this.tipo == 2) {
      return false;
    }

    let margen = 8;

    return (
      personaje.x + personaje.ancho / 2 - margen > this.x &&
      personaje.x - personaje.ancho / 2 + margen < this.x + this.ancho &&
      personaje.y + personaje.alto - margen > this.y &&
      personaje.y + margen < this.y + this.alto
    );
  }
}


// CLASE COLECCIONABLE


class Coleccionable {

  constructor(imagen, altura) {

    this.x = 800;
    this.y = altura;

    this.ancho = 38;
    this.alto = 38;

    this.imagen = imagen;
  }


  actualizar(velocidadActual) {

    this.x -= velocidadActual;
  }


  mostrar() {

    imageMode(CENTER);

    image(this.imagen,this.x,this.y,this.ancho,this.alto);
  }


  colisiona(personaje) {

    return (
      personaje.x + personaje.ancho / 2 > this.x - this.ancho / 2 &&
      personaje.x - personaje.ancho / 2 < this.x + this.ancho / 2 &&
      personaje.y + personaje.alto > this.y - this.alto / 2 &&
      personaje.y < this.y + this.alto / 2
    );
  }
}


// CLASE JUEGO


class Juego {

  constructor() {

    this.reiniciar();
  }


  reiniciar() {

    this.puntos = 0;

    this.obstaculos = [];
    this.coleccionables = [];

    this.contadorObstaculos = 0;

    this.intervaloSiguiente = 90 + floor(random(-10, 11));

    this.tiempoSeguridad = 90;

    this.recolectados = 0;

    this.objetosAparecidos = [
      false, false, false,
      false, false, false
    ];

    this.progresoEscenario = 0;
    this.posicionFondo = 0;

    this.metaActiva = false;
    this.terminado = false;

    personaje = new Nakamura();
  }


  // VELOCIDAD DEL RECORRIDO

  obtenerVelocidad() {

    if (this.puntos <= 5) {
      return 5;
    }

    if (this.puntos <= 10) {
      return 5.5;
    }

    if (this.puntos <= 15) {
      return 6;
    }

    return 6.5;
  }


  obtenerIntervalo() {

    if (this.puntos <= 5) {
      return 90;
    }

    if (this.puntos <= 10) {
      return 80;
    }

    if (this.puntos <= 15) {
      return 70;
    }

    return 60;
  }


  obtenerProbabilidadSegundoObstaculo() {

    if (this.puntos < 5) {
      return 0;
    }

    if (this.puntos < 10) {
      return 0.12;
    }

    if (this.puntos < 15) {
      return 0.22;
    }

    return 0.35;
  }


  actualizar() {

    if (this.terminado) {
      return;
    }

    let velocidadActual = this.obtenerVelocidad();

    if (!this.metaActiva) {

      personaje.actualizar();

    } else {

      personaje.x += 4;
      personaje.actualizar();

      if (personaje.x >= 760) {

        this.ganar();
        return;
      }
    }


    // ESCENARIO

    if (!this.metaActiva) {

      this.progresoEscenario += velocidadActual;

      this.posicionFondo = -((this.progresoEscenario - 800) % 800);
    }


    // GENERACIÓN DE OBSTÁCULOS

    if (!this.metaActiva) {

      this.contadorObstaculos++;

      let distanciaMinima =
        velocidadActual * this.tiempoSeguridad;

      let ultimoBorde = -Infinity;

      for (let i = 0; i < this.obstaculos.length; i++) {

        let borde =
          this.obstaculos[i].x +
          this.obstaculos[i].ancho;

        if (borde > ultimoBorde) {
          ultimoBorde = borde;
        }
      }

      let espacioDisponible = 800 - ultimoBorde;

      if (
        this.contadorObstaculos >= this.intervaloSiguiente &&
        (this.obstaculos.length == 0 || espacioDisponible >= distanciaMinima)
      ) {

        let primerObstaculo = new Obstaculo();

        this.obstaculos.push(primerObstaculo);

        if (random(1) < this.obtenerProbabilidadSegundoObstaculo()) {

          let segundoObstaculo = new Obstaculo();

          segundoObstaculo.x =
            primerObstaculo.x +
            primerObstaculo.ancho +
            distanciaMinima +
            random(0, 50);

          this.obstaculos.push(segundoObstaculo);
        }

        this.contadorObstaculos = 0;

        this.intervaloSiguiente =
          this.obtenerIntervalo() +
          floor(random(-10, 11));
      }
    }


    // OBSTÁCULOS

    for (let i = this.obstaculos.length - 1; i >= 0; i--) {

      let obstaculo = this.obstaculos[i];

      obstaculo.actualizar(velocidadActual);

      if (obstaculo.colisiona(personaje)) {

        this.perder();
        return;
      }

      if (
        obstaculo.tipo != 2 &&
        !obstaculo.puntoSumado &&
        obstaculo.x + obstaculo.ancho < personaje.x
      ) {

        this.puntos++;

        obstaculo.puntoSumado = true;

        this.comprobarColeccionables();
      }

      if (obstaculo.x + obstaculo.ancho < 0) {

        this.obstaculos.splice(i, 1);
      }
    }


    // COLECCIONES

    for (let i = this.coleccionables.length - 1; i >= 0; i--) {

      let objeto = this.coleccionables[i];

      objeto.actualizar(velocidadActual);

      if (objeto.colisiona(personaje)) {

        this.recolectados++;

        this.coleccionables.splice(i, 1);

      } else if (objeto.x < -50) {

        this.coleccionables.splice(i, 1);
      }
    }


    // LLEGADA

    if (this.puntos >= 20 && !this.metaActiva) {

      this.metaActiva = true;

      this.obstaculos = [];
      this.coleccionables = [];

      this.contadorObstaculos = 0;

      personaje.x = 80;
    }
  }


  // APARICIÓN DE LOS SEIS OBJETOS

  comprobarColeccionables() {

    if (this.puntos >= 3 && !this.objetosAparecidos[0]) {

      this.coleccionables.push(
        new Coleccionable(imgObjeto1, random(210, 240))
      );

      this.objetosAparecidos[0] = true;
    }

    if (this.puntos >= 6 && !this.objetosAparecidos[1]) {

      this.coleccionables.push(
        new Coleccionable(imgObjeto2, random(190, 225))
      );

      this.objetosAparecidos[1] = true;
    }

    if (this.puntos >= 9 && !this.objetosAparecidos[2]) {

      this.coleccionables.push(
        new Coleccionable(imgObjeto3, random(170, 210))
      );

      this.objetosAparecidos[2] = true;
    }

    if (this.puntos >= 12 && !this.objetosAparecidos[3]) {

      this.coleccionables.push(
        new Coleccionable(imgObjeto1, random(210, 240))
      );

      this.objetosAparecidos[3] = true;
    }

    if (this.puntos >= 15 && !this.objetosAparecidos[4]) {

      this.coleccionables.push(
        new Coleccionable(imgObjeto2, random(190, 225))
      );

      this.objetosAparecidos[4] = true;
    }

    if (this.puntos >= 18 && !this.objetosAparecidos[5]) {

      this.coleccionables.push(
        new Coleccionable(imgObjeto3, random(170, 210))
      );

      this.objetosAparecidos[5] = true;
    }
  }


  mostrar() {

    this.dibujarEscenario();

    for (let i = 0; i < this.obstaculos.length; i++) {
      this.obstaculos[i].mostrar();
    }

    for (let i = 0; i < this.coleccionables.length; i++) {
      this.coleccionables[i].mostrar();
    }

    personaje.mostrar();

    fill(255);
    stroke(0);
    strokeWeight(3);

    textSize(18);
    textAlign(LEFT, TOP);

    text("PUNTOS: " + this.puntos, 20, 15);

    textAlign(CENTER, TOP);
    text("INTENTOS: " + intentos, 400, 15);

    textAlign(RIGHT, TOP);
    text("OBJETOS: " + this.recolectados + "/6", 780, 15);

    noStroke();
  }

  // ESCENARIOS DEL RECORRIDO
  dibujarEscenario() {

    imageMode(CORNER);

    if (this.metaActiva) {

      image(escenarioLlegada, 0, 0, 800, 400);

    } else if (this.progresoEscenario < 800) {

      let desplazamiento = this.progresoEscenario;

      image(escenarioSalida, -desplazamiento, 0, 800, 400);

      image(escenarioPasillo, 800 - desplazamiento, 0, 800, 400);

      image(escenarioPasillo, 1600 - desplazamiento, 0, 800, 400);

    } else {

      image(escenarioPasillo, this.posicionFondo, 0, 800, 400);

      image(escenarioPasillo, this.posicionFondo + 800, 0, 800, 400);
    }
  }


  ganar() {

    this.terminado = true;

    if (musica && musica.isPlaying()) {
      musica.stop();
    }

    if (this.recolectados == 6) {

      pantalla = 4;

    } else {

      pantalla = 5;
    }
  }


  perder() {

    this.terminado = true;

    if (musica && musica.isPlaying()) {
      musica.stop();
    }

    pantalla = 5;
  }
}

// INICUA JUEGO

function iniciarPartida() {

  if (musica && musica.isPlaying()) {
    musica.stop();
  }

  intentos++;

  juego.reiniciar();

  pantalla = 3;

  if (musica) {
    musica.loop();
  }
}


function volverAlMenu() {

  if (musica && musica.isPlaying()) {
    musica.stop();
  }

  intentos = 0;

  pantalla = 0;
}

// MOUSE

function mousePressed() {

  if (pantalla == 0) {

    if (
      mouseX > 200 &&
      mouseX < 380 &&
      mouseY > 292 &&
      mouseY < 348
    ) {

      pantalla = 1;

    } else if (
      mouseX > 420 &&
      mouseX < 600 &&
      mouseY > 292 &&
      mouseY < 348
    ) {

      intentos = 0;

      pantalla = 2;
      posicionCreditos = 0;
    }
  }


  else if (pantalla == 1) {

    if (
      mouseX > 150 &&
      mouseX < 350 &&
      mouseY > 342 &&
      mouseY < 388
    ) {

      volverAlMenu();

    } else if (
      mouseX > 450 &&
      mouseX < 650 &&
      mouseY > 342 &&
      mouseY < 388
    ) {

      iniciarPartida();
    }
  }


  else if (pantalla == 2) {

    if (
      mouseX > 310 &&
      mouseX < 490 &&
      mouseY > 342 &&
      mouseY < 388
    ) {

      volverAlMenu();
    }
  }


  else if (pantalla == 4 || pantalla == 5) {

    if (
      mouseX > 200 &&
      mouseX < 380 &&
      mouseY > 342 &&
      mouseY < 388
    ) {

      iniciarPartida();

    } else if (
      mouseX > 450 &&
      mouseX < 650 &&
      mouseY > 342 &&
      mouseY < 388
    ) {

      volverAlMenu();
    }
  }
}

// TECLADO

function keyPressed() {

  if (pantalla == 3) {

    if (keyCode == UP_ARROW) {

      personaje.saltar();
    }
  }
}
