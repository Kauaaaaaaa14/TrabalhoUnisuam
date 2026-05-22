import { Component } from '@angular/core';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent,
  IonItem, IonLabel, IonIcon, IonAvatar
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { schoolOutline, idCardOutline, sunnyOutline, businessOutline } from 'ionicons/icons';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: true,
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent,
    IonItem, IonLabel, IonIcon, IonAvatar
  ],
})
export class Tab1Page {
  // Dados do aluno
  nomeCompleto = 'Kauã Teixeira Muzzy';
  turma = 'Manhã';
  unidade = 'Unisuam - Bonsucesso';
  matricula = '25108237';
  periodo = 'Manhã';
  fotoAluno = 'assets/foto-kaua.png';

  constructor() {
    addIcons({ schoolOutline, idCardOutline, sunnyOutline, businessOutline });
  }
}
