import { Component, Input } from '@angular/core';
import { Fridge } from '../../fridge';
import { FridgeService } from '../../services/fridge-service';

@Component({
  imports: [],
  selector: 'app-fridge-card',
  styleUrl: './fridge-card.css',
  templateUrl: './fridge-card.html',
})
export class FridgeCard {
  constructor(private fridgeService: FridgeService) { }
  @Input() fridge!: Fridge;
  deleteFridge() {
    this.fridgeService.deleteFridge(this.fridge.fridgeId).subscribe();
  }
}