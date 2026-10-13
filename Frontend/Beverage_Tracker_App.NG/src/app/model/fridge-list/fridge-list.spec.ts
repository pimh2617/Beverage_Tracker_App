import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FridgeList } from './fridge-list';

describe('FridgeList', () => {
  let component: FridgeList;
  let fixture: ComponentFixture<FridgeList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FridgeList],
    }).compileComponents();

    fixture = TestBed.createComponent(FridgeList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
