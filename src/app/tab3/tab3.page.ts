import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent,
  IonButton, IonIcon, IonSpinner, IonList
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { listOutline, trashOutline, cartOutline } from 'ionicons/icons';
import { ProductsService } from '../services/products.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent,
    IonButton, IonIcon, IonSpinner, IonList
  ],
})
export class Tab3Page implements OnInit {

  produtos: Product[] = [];
  mostrarLista = false;
  carregando = false;

  constructor(private productsService: ProductsService) {
    addIcons({ listOutline, trashOutline, cartOutline });
  }

  ngOnInit(): void {
    // Carrega os produtos da API, caso ainda não tenham sido carregados
    if (this.productsService.total() === 0) {
      this.carregando = true;
      this.productsService.carregarProdutos().subscribe({
        next: (dados) => {
          this.produtos = dados;
          this.carregando = false;
        },
        error: () => {
          this.carregando = false;
        },
      });
    } else {
      this.produtos = this.productsService.getProdutos();
    }
  }

  /** Botão 1 — Apresenta TODOS os produtos da lista */
  apresentarTodos(): void {
    this.mostrarLista = true;
  }

  /** Botão "Suprimir lista da tela" — aparece depois que o usuário clica no botão 1 */
  suprimirLista(): void {
    this.mostrarLista = false;
  }
}
