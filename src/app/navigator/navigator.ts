import { Component } from '@angular/core';

@Component({
  selector: 'app-navigator',
  standalone: false,
  templateUrl: './navigator.html',
  styleUrl: './navigator.css',
})
export class Navigator {
  protected window: 'calculator' | 'ai-chat' | 'catalog' | 'main' | 'calorizator' = 'main';
}
