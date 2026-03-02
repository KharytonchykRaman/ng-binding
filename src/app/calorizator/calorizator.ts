import { Component } from '@angular/core';
import { randInt, randFloat } from '../utils/random';
import { productNames } from '../utils/mockedData';

interface Product {
  title: string;
  proteins: number;
  fats: number;
  carbohydrates: number;
  kcalories: number;
  imgSrc: string;
}
@Component({
  selector: 'app-calorizator',
  standalone: false,
  templateUrl: './calorizator.html',
  styleUrl: './calorizator.css',
})
export class Calorizator {
  private amount: number = randInt(10, 20);
  protected products: Product[] = Array.from({ length: this.amount }, () => ({
    title: productNames[randInt(0, productNames.length - 1)],
    proteins: Math.random() < 0.8 ? randFloat(0, 10) : 0,
    fats: Math.random() < 0.8 ? randFloat(5, 30) : 0,
    carbohydrates: Math.random() < 0.8 ? randFloat(5, 30) : 0,
    kcalories: Math.random() < 0.8 ? randFloat(30, 500) : 0,
    imgSrc: Math.random() < 0.8 ? `cat${randInt(1, 10)}.jpg` : '',
  }));
}
