import { Component, Input } from '@angular/core';
import { Beverages } from '../../beverages';
import { BeveragesService } from '../../services/beverages-service';


@Component({
  selector: 'app-beverages-card',
  styleUrl: './beverages-card.css',
  templateUrl: './beverages-card.html',
})
export class BeveragesCard {
  constructor(private beveragesService: BeveragesService) { }
  @Input() beverage!: Beverages;
  deleteBeverage() {
    this.beveragesService.deleteBeverage(this.beverage.beverageId).subscribe();
  }
}