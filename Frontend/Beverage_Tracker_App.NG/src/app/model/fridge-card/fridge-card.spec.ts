import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FridgeCard } from './fridge-card';

describe('FridgeCard', () => {
  let component: FridgeCard;
  let fixture: ComponentFixture<FridgeCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FridgeCard],
    }).compileComponents();

    fixture = TestBed.createComponent(FridgeCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
