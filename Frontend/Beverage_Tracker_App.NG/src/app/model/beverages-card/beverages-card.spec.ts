import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BeveragesCard } from './beverages-card';

describe('BeveragesCard', () => {
  let component: BeveragesCard;
  let fixture: ComponentFixture<BeveragesCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BeveragesCard],
    }).compileComponents();

    fixture = TestBed.createComponent(BeveragesCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
