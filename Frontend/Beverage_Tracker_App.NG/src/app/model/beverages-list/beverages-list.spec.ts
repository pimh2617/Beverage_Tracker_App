import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BeveragesList } from './beverages-list';

describe('BeveragesList', () => {
  let component: BeveragesList;
  let fixture: ComponentFixture<BeveragesList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BeveragesList],
    }).compileComponents();

    fixture = TestBed.createComponent(BeveragesList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
