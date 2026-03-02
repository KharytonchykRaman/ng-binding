import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Calorizator } from './calorizator';

describe('Calorizator', () => {
  let component: Calorizator;
  let fixture: ComponentFixture<Calorizator>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Calorizator]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Calorizator);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
