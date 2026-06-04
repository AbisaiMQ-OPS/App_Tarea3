import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-traductor',
  templateUrl: './traductor.page.html',
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule]
})
export class TraductorPage {
  numeroInput: number | null = null;
  resultadoEnLetras: string = '';

  convertir() {
    if (!this.numeroInput || this.numeroInput < 1 || this.numeroInput > 1000) {
      this.resultadoEnLetras = 'Por favor, ingrese un número válido entre 1 y 1000.';
      return;
    }
    this.resultadoEnLetras = this.numeroALetras(this.numeroInput);
  }

  private numeroALetras(num: number): string {
    if (num === 1000) return 'mil';
    if (num === 0) return 'cero';

    const unidades = ['', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve'];
    const decenas = ['', 'diez', 'veinte', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'];
    const especiales = ['diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve'];
    const centenares = ['', 'cien', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos'];

    let letras = '';

    // Centenas
    const c = Math.floor(num / 100);
    const restoC = num % 100;
    if (c > 0) {
      if (c === 1 && restoC > 0) letras += 'ciento ';
      else letras += centenares[c] + ' ';
    }

    // Decenas y Unidades
    if (restoC >= 10 && restoC <= 19) {
      letras += especiales[restoC - 10];
    } else {
      const d = Math.floor(restoC / 10);
      const u = restoC % 10;
      if (d > 0) {
        if (d === 2 && u > 0) {
          letras += 'veinti' + unidades[u];
          return letras.trim();
        }
        letras += decenas[d];
        if (u > 0) letras += ' y ';
      }
      if (u > 0 && !(d === 2)) {
        letras += unidades[u];
      }
    }
    return letras.trim();
  }
}