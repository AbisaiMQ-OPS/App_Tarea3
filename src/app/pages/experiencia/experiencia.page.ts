import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-experiencia',
  templateUrl: './experiencia.page.html',
  standalone: true,
  imports: [IonicModule]
})
export class ExperienciaPage implements OnInit {
  videoUrl!: SafeResourceUrl;

  constructor(private sanitizer: DomSanitizer) {}

  ngOnInit() {
    // Reemplaza "ID_DE_TU_VIDEO" con el identificador real de YouTube tras grabar tu video
    const rawUrl = 'https://www.youtube.com/embed/c16ZZ9lgOdM';
    this.videoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(rawUrl);
  }
}
