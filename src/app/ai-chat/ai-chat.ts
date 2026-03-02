import { Component } from '@angular/core';
import { aiResponses } from '../utils/mockedData';
import { randInt } from '../utils/random';

@Component({
  selector: 'app-ai-chat',
  standalone: false,
  templateUrl: './ai-chat.html',
  styleUrl: './ai-chat.css',
})
export class AiChat {
  protected isLogo: boolean = true;
  protected dialog: { userInput: string; aiResponse: string; randImg: string }[] = [];

  public onSend(input: HTMLInputElement): void {
    this.dialog.push({
      userInput: input.value,
      aiResponse: aiResponses[randInt(0, aiResponses.length - 1)],
      randImg: `cat${randInt(1, 10)}.jpg`,
    });
    input.value = '';
    this.isLogo = false;
  }
}
