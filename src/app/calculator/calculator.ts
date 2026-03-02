import { Component } from '@angular/core';

@Component({
  selector: 'app-calculator',
  standalone: false,
  templateUrl: './calculator.html',
  styleUrl: './calculator.css',
})
export class Calculator {
  protected firstNumber: number | null = null;
  protected secondNumber: number | null = null;
  protected operation: '+' | '-' | '*' | '/' | '^' = '+';
  protected history: string[] = [];

  public calculate(): void {
    if (this.firstNumber === null || this.secondNumber === null) {
      alert('Введите оба числа.');
      return;
    }

    let result: number | string;
    const a = this.firstNumber;
    const b = this.secondNumber;

    switch (this.operation) {
      case '+':
        result = a + b;
        break;
      case '-':
        result = a - b;
        break;
      case '*':
        result = a * b;
        break;
      case '/':
        if (b === 0) {
          result = 'Деление на ноль';
        } else {
          result = a / b;
        }
        break;
      case '^':
        result = Math.pow(a, b);
        break;
      default:
        result = 'Ошибка';
    }

    const expression = `${a} ${this.operation} ${b} = ${result}`;
    this.history.unshift(expression);
  }
}
