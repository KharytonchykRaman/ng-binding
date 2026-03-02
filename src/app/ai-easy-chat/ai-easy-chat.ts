import { Component } from '@angular/core';
import { aiResponses } from '../utils/mockedData';
import { randInt } from '../utils/random';

@Component({
  selector: 'app-ai-easy-chat',
  standalone: false,
  templateUrl: './ai-easy-chat.html',
  styleUrl: './ai-easy-chat.css',
})
export class AiEasyChat {
  protected isLogo: boolean = true;
  protected userInput: string = '';
  protected aiResponse: string = '';

  public onSend(input: HTMLInputElement): void {
    this.userInput = input.value;
    input.value = '';
    this.aiResponse = aiResponses[randInt(0, aiResponses.length - 1)];
    this.isLogo = false;
  }
}
