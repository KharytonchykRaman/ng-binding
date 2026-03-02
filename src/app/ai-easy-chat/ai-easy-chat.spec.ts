import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AiEasyChat } from './ai-easy-chat';

describe('AiEasyChat', () => {
  let component: AiEasyChat;
  let fixture: ComponentFixture<AiEasyChat>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AiEasyChat]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AiEasyChat);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
