import { Component } from '@angular/core';
import { randInt } from '../utils/random';
import { ssdNames } from '../utils/mockedData';

interface Product {
  img: string;
  title: string;
  capacityTB: number;
  offers: number;
  price: number;
}
@Component({
  selector: 'app-catalog',
  standalone: false,
  templateUrl: './catalog.html',
  styleUrl: './catalog.css',
})
export class Catalog {
  private amount: number = randInt(3, 7);
  protected products: Product[] = Array.from({ length: this.amount }, () => ({
    img: `cat${randInt(1, 10)}.jpg`,
    title: ssdNames[randInt(0, ssdNames.length - 1)],
    capacityTB: randInt(1, 2),
    offers: randInt(0, 5),
    price: randInt(1000, 20000),
  }));

  protected newTitle: string = '';
  protected newImg: string = '';
  protected newCapacityGB: number = 0;
  protected newPrice: number = 0;

  get capacities(): number[] {
    const list: number[] = [];
    for (let cap = 128; cap <= 8192; cap += 128) {
      list.push(cap);
    }
    return list;
  }

  onAddProduct(): void {
    const newProduct: Product = {
      title: this.newTitle.trim() || 'Без названия',
      img: this.newImg.trim(),
      capacityTB: Number((this.newCapacityGB / 1024).toFixed(2)),
      price: this.newPrice,
      offers: 1,
    };

    this.products.unshift(newProduct);

    this.newTitle = '';
    this.newImg = '';
    this.newCapacityGB = 0;
    this.newPrice = 0;
  }
}
