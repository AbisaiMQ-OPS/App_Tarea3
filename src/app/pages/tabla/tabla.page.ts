import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tabla',
  templateUrl: './tabla.page.html',
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule]
})
export class TablaPage {
  numero: number = 1;
  filas: number[] = Array.from({ length: 13 }, (_, i) => i + 1); // [1, 2, ..., 13]
}
