import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent,
  IonButton, IonIcon, IonSpinner, IonGrid, IonRow, IonCol
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { arrowBack, arrowForward } from 'ionicons/icons';
import { ProductsService } from '../services/products.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent,
    IonButton, IonIcon, IonSpinner, IonGrid, IonRow, IonCol
  ],
})
export class Tab2Page implements OnInit {

  produtos: Product[] = [];
  indiceAtual = 0;
  carregando = true;
  erro = '';

  constructor(private productsService: ProductsService) {
    addIcons({ arrowBack, arrowForward });
  }

  ngOnInit(): void {
    // Se já tiver produtos carregados, reutiliza; senão, faz a requisição
    if (this.productsService.total() > 0) {
      this.produtos = this.productsService.getProdutos();
      this.carregando = false;
    } else {
      this.productsService.carregarProdutos().subscribe({
        next: (dados) => {
          this.produtos = dados;
          this.carregando = false;
        },
        error: (err) => {
          this.erro = 'Erro ao carregar produtos: ' + err.message;
          this.carregando = false;
        },
      });
    }
  }

  /** Botão 1 — próximo produto */
  proximo(): void {
    if (this.indiceAtual < this.produtos.length - 1) {
      this.indiceAtual++;
    }
  }

  /** Botão 2 — produto anterior */
  anterior(): void {
    if (this.indiceAtual > 0) {
      this.indiceAtual--;
    }
  }

  /** Desabilita o botão "próximo" no final da lista */
  isFinalDaLista(): boolean {
    return this.indiceAtual >= this.produtos.length - 1;
  }

  /** Desabilita o botão "anterior" no início da lista */
  isInicioDaLista(): boolean {
    return this.indiceAtual <= 0;
  }

  /** Retorna o produto atualmente exibido */
  get produtoAtual(): Product | undefined {
    return this.produtos[this.indiceAtual];
  }
}
