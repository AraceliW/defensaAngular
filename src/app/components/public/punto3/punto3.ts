import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-punto3',
  imports: [CommonModule],
  templateUrl: './punto3.html',
  styleUrl: './punto3.css',
})
export class Punto3 {
  cartas: any[] = [];
  cartasSeleccionadas: any[] = [];
  intentos: number = 0;
  juegoIniciado: boolean = false;
  habilitarVolteo: boolean = false;

  constructor() { }

  iniciarJuego(): void {
    this.intentos = 5;
    this.juegoIniciado = true;
    this.habilitarVolteo = false;
    this.cartasSeleccionadas = new Array();
    let pares = ['🎭', '🎱', '🔮', '🎰', '🐶', '🐱'];
    let mazoTemporal = new Array();

    for (let i = 0; i < pares.length; i++) {
      mazoTemporal.push({ imagen: pares[i], estado: 'tapada' });
      mazoTemporal.push({ imagen: pares[i], estado: 'tapada' });
    }

    this.cartas = new Array();
    let cantidad = mazoTemporal.length;

    for (let i = 0; i < cantidad; i++) {
      let indiceAleatorio = Math.floor(Math.random() * mazoTemporal.length);
      this.cartas.push(mazoTemporal[indiceAleatorio]);
      mazoTemporal.splice(indiceAleatorio, 1);
    }
  }

  reiniciarJuego(): void {
    this.cartas = new Array();
    this.juegoIniciado = false;
    this.intentos = 0;
    this.habilitarVolteo = false;
  }


  intentar(): void {
    if (this.juegoIniciado === true && this.intentos > 0) {
      this.habilitarVolteo = true;
    }
  }

  voltearCarta(carta: any): void {
    if (this.habilitarVolteo === true && carta.estado === 'tapada' && this.cartasSeleccionadas.length < 2) {
      carta.estado = 'descubierta';
      this.cartasSeleccionadas.push(carta);
      if (this.cartasSeleccionadas.length === 2) {
        this.habilitarVolteo = false;
        setTimeout(() => {
          this.verificarCartas();
        }, 1000);
      }
    }
  }

  verificarCartas(): void {
    let carta1 = this.cartasSeleccionadas[0];
    let carta2 = this.cartasSeleccionadas[1];
    if (carta1.imagen === carta2.imagen) {
      carta1.estado = 'emparejada';
      carta2.estado = 'emparejada';
      this.verificarVictoria();
    } else {
      carta1.estado = 'tapada';
      carta2.estado = 'tapada';
      this.intentos = this.intentos - 1;
      if (this.intentos === 0) {
        alert("Fin del juego, te quedaste sin intentos.");
        this.juegoIniciado = false;
      }
    }
    this.cartasSeleccionadas = new Array();
  }

  verificarVictoria(): void {
    let victoria: boolean = true;
    for (let i = 0; i < this.cartas.length; i++) {
      if (this.cartas[i].estado !== 'emparejada') {
        victoria = false;
        break;
      }
    }
    if (victoria === true) {
      alert("¡Felicidades, has ganado! Descubriste todo el tablero.");
      this.juegoIniciado = false;
    }
  }
}