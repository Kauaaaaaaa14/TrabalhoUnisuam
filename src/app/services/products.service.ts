import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap, map, of, catchError } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root',
})
export class ProductsService {
  private readonly apiUrl = 'https://fakestoreapi.com/products';

  // IDs com imagem local no projeto (src/assets/products/produto-<id>.png)
  private readonly idsComImagemLocal = [1, 2, 3, 5, 7, 9, 10, 14, 15, 19];

  // Array de objetos que armazena os produtos consumidos da API
  private produtos: Product[] = [];

  // BehaviorSubject para emitir mudanças aos componentes
  private produtos$ = new BehaviorSubject<Product[]>([]);

  constructor(private http: HttpClient) {}

  /**
   * Consome a API e armazena os produtos no array.
   * Sobrescreve a URL das imagens dos produtos com imagens locais
   * para garantir que sempre apareçam, mesmo offline.
   */
  carregarProdutos(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl).pipe(
      map((dados) =>
        dados
          .filter((p) => this.idsComImagemLocal.includes(p.id))
          .map((p) => ({ ...p, image: `assets/products/produto-${p.id}.png` }))
      ),
      tap((dados) => {
        this.produtos = dados;
        this.produtos$.next(dados);
      }),
      catchError(() => {
        const fallback = this.produtosFallback();
        this.produtos = fallback;
        this.produtos$.next(fallback);
        return of(fallback);
      })
    );
  }

  getProdutos$(): Observable<Product[]> { return this.produtos$.asObservable(); }
  getProdutos(): Product[] { return this.produtos; }
  total(): number { return this.produtos.length; }
  getProdutoPorIndice(indice: number): Product | undefined { return this.produtos[indice]; }

  /** Lista offline usada quando a API estiver indisponível */
  private produtosFallback(): Product[] {
    return [
      { id: 1,  title: 'Fjallraven Foldsack No. 1 Backpack',                                    price: 109.95, category: "men's clothing",   description: 'Mochila ideal para uso diário e caminhadas. Compartimento acolchoado para notebook de até 15 polegadas.', image: 'assets/products/produto-1.png' },
      { id: 2,  title: 'Mens Casual Premium Slim Fit T-Shirts',                                 price: 22.30,  category: "men's clothing",   description: 'Estilo slim fit, manga longa raglan, gola com três botões, tecido leve.',                              image: 'assets/products/produto-2.png' },
      { id: 3,  title: 'Mens Cotton Jacket',                                                    price: 55.99,  category: "men's clothing",   description: 'Excelente jaqueta para outono, inverno e primavera. Trabalho, caminhadas, camping.',                   image: 'assets/products/produto-3.png' },
      { id: 5,  title: "John Hardy Women's Legends Naga Gold & Silver Dragon Station Chain",    price: 695.00, category: 'jewelery',         description: 'Coleção Legends. O dragão Naga foi inspirado no mítico dragão de água que protege a pérola do oceano.', image: 'assets/products/produto-5.png' },
      { id: 7,  title: 'White Gold Plated Princess Ring',                                       price: 9.99,   category: 'jewelery',         description: 'Anel solitário clássico para noivado e casamento, ouro branco banhado.',                               image: 'assets/products/produto-7.png' },
      { id: 9,  title: 'WD 2TB Elements Portable External Hard Drive USB 3.0',                  price: 64.00,  category: 'electronics',      description: 'Compatível com USB 3.0 e USB 2.0. Transferências de dados rápidas. Alta capacidade.',                  image: 'assets/products/produto-9.png' },
      { id: 10, title: 'SanDisk SSD PLUS 1TB Internal SSD - SATA III 6 Gb/s',                   price: 109.00, category: 'electronics',      description: 'Upgrade fácil para boot, desligamento e aplicativos mais rápidos.',                                    image: 'assets/products/produto-10.png' },
      { id: 14, title: 'Samsung 49-Inch CHG90 144Hz Curved Gaming Monitor',                     price: 999.99, category: 'electronics',      description: 'Monitor gamer ultrawide 49 polegadas 32:9 curvado, tecnologia QLED e suporte HDR.',                    image: 'assets/products/produto-14.png' },
      { id: 15, title: "BIYLACLESEN Women's 3-in-1 Snowboard Jacket",                           price: 56.99,  category: "women's clothing", description: 'Jaqueta de snowboard feminina 3-em-1, 100% poliéster, com forro de lã removível.',                      image: 'assets/products/produto-15.png' },
      { id: 19, title: "Opna Women's Short Sleeve Moisture T-Shirt",                            price: 7.95,   category: "women's clothing", description: '100% poliéster, leve, espaçosa, altamente respirável com tecido que afasta umidade.',                  image: 'assets/products/produto-19.png' },
    ];
  }
}
