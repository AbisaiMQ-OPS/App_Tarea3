import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

// Importa los componentes individuales desde /standalone
import { 
  IonApp, IonSplitPane, IonMenu, IonContent, 
  IonList, IonListHeader, IonNote, IonMenuToggle, 
  IonItem, IonIcon, IonLabel, IonRouterOutlet 
} from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';
import { person, add, text, calculator, videocam } from 'ionicons/icons';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: true,
  // Añade cada componente en el arreglo de imports
  imports: [
    CommonModule, RouterLink, RouterLinkActive,
    IonApp, IonSplitPane, IonMenu, IonContent, 
    IonList, IonListHeader, IonNote, IonMenuToggle, 
    IonItem, IonIcon, IonLabel, IonRouterOutlet
  ]
})
export class AppComponent {
  public appPages = [
    { title: 'Página Inicial', url: '/pages/inicio', icon: 'person' },
    { title: 'Sumadora', url: '/pages/sumadora', icon: 'add' },
    { title: 'Traductor', url: '/pages/traductor', icon: 'text' },
    { title: 'Tabla de Multiplicar', url: '/pages/tabla', icon: 'calculator' },
    { title: 'Experiencia Personal', url: '/pages/experiencia', icon: 'videocam' }
  ];

  constructor() {
    addIcons({ person, add, text, calculator, videocam });
  }
}