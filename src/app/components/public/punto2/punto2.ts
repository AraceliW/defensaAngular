import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-punto2',
  imports: [CommonModule],
  templateUrl: './punto2.html',
  styleUrl: './punto2.css'
})
export class Punto2 {
  productos: any[] = [
    { 
      nombre: 'Mario Kart™ World', 
      descripcion: 'Prepara tus llantas para un juego totalmente nuevo de la serie Mario Kart', 
      precio: 100000,
      img: 'assets/images/4-mariokart.jpg'
    },
    { 
      nombre: 'Adaptador APPLE de 30 Pins a Lightning', 
      descripcion: 'Este adaptador permite conectar dispositivos con un conector lightnins a muchos de tus accesorios de 30 pines.', 
      precio: 78300,
      img: 'assets/images/3-adaptador.jpg'
    },
    { 
      nombre: 'Sony PlayStation 5 - Consola Slim 1TB y lector de disco.', 
      descripcion: 'PS5®, los jugadores obtienen una potente tecnología de gaming en un diseño de consola compacto y elegante.', 
      precio: 1500000,
      img: 'assets/images/1-ps5.jpg'
    },
    {
      nombre: 'Auriculares HyperX Cloud Stinger Core Wireless - PS4/PS5', 
      descripcion: 'Los auriculares inalámbricos HyperX Cloud Stinger Core son ligeros, duraderos y aptos para jugar en sistemas PS4™ y PS5™.', 
      precio: 90400,
      img: 'assets/images/2-auriculares.jpg'
    }
  ];

  carrito: any[] = [];
  total: number = 0;

  constructor() {}

  agregarAlCarrito(producto: any): void {
    let yaExiste: boolean = false;
    for (let i=0; i < this.carrito.length; i++) {
      if (this.carrito[i].nombre === producto.nombre) {
        yaExiste = true;
        break;
      }
    }
    if (yaExiste === false) {
      this.carrito.push(producto);
      this.total = this.total + producto.precio;
    }  else{
      alert('El producto"' + producto.nombre + '" ya se encuentra en el carrito');
    }
  }

  pagar(): void {
    this.carrito = new Array();
    this.total = 0;
  }

}







//descuento se escribe con 0.20 para 20%
/*
  La expresión precio - (precio * descuento) calcula el precio final de un producto aplicando un 
  descuento. Primero multiplica el precio por el porcentaje de descuento para obtener cuánto dinero 
  se debe descontar, y luego ese valor se resta al precio original. Por ejemplo, si un producto cuesta 
  $1000 y tiene un descuento del 20% (0.20), primero se calcula 1000 * 0.20 = 200, y después 1000 - 200 = 
  800, dando como resultado el precio final con descuento aplicado.
*/

//Si agrego a una propiedad mas al objeto como por ejemplo descuento, tengo que agregarselo a 
// todos los productos, aunque no lo use, para que no me tire error de que no existe esa propiedad 
// en los objetos que no la tienen.

//Caso que sea descuento el atributo a agregar:
// agregar al inicio despues del constructor:
/*
  obtenerPrecioFinal(producto: any): number {
    return producto.precio - (producto.precio * producto.descuento);
  }
*/

//Luego modificar agregarAlCarrito:
/*
   agregarAlCarrito(producto: any): void {
    let yaExiste: boolean = false;
    for (let i = 0; i < this.carrito.length; i++) {
      if (this.carrito[i].nombre === producto.nombre) {
        yaExiste = true;
        break;
      }
    }
    if (yaExiste === false) {
      this.carrito.push(producto);
      this.total += this.obtenerPrecioFinal(producto);
    } else {
      alert('El producto "' + producto.nombre + '" ya se encuentra en el carrito');
    }
  }
*/

//Luego en el html agregar:
/*
   <!-- Descuento -->
            <p class="mb-1 text-success">
                Descuento:
                {{ prod.descuento | percent }}
            </p>
    <!-- Precio final -->
            <p class="fs-5 fw-bold text-danger">
                {{ obtenerPrecioFinal(prod) | currency }}
            </p>
*/

// Función para agregar o incrementar la cantidad de un producto
/*
  agregarAlCarrito(producto: any): void {
    let yaExiste: boolean = false;
    for (let i = 0; i < this.carrito.length; i++) {
      if (this.carrito[i].nombre === producto.nombre) {
        this.carrito[i].cantidad = this.carrito[i].cantidad + 1;
        yaExiste = true;
        break;
      }
    }
    if (yaExiste === false) {
      let productoTemp = {
        nombre: producto.nombre,
        descripcion: producto.descripcion,
        img: producto.img,
        precio: producto.precio,
        cantidad: 1
      };
      this.carrito.push(productoTemp);
    }  
    this.total = this.total + producto.precio;
  }
*/

//En el html agregar debajo del precio:
/*
  <h6 class="my-0">{{ item.nombre }}</h6>
  <small class="text-muted">Cantidad: {{ item.cantidad }}</small>
  <span class="text-muted">{{ item.precio * item.cantidad | currency }}</span>
*/

//Si es iva el calculo es: precio + (precio * iva)
