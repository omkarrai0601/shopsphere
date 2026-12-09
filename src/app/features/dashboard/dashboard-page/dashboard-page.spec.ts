import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { QuoteApi } from '../quote-api';
import { DashboardPage } from './dashboard-page';

describe('DashboardPage', () => {
  let component: DashboardPage;
  let fixture: ComponentFixture<DashboardPage>;

  beforeEach(async () => {
    const fakeQuoteApi = {
      getRandom: () => of({ id: 1, quote: 'Test quote', author: 'Om' }),
    };

    await TestBed.configureTestingModule({
      imports: [DashboardPage],
      providers: [{ provide: QuoteApi, useValue: fakeQuoteApi }],
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
