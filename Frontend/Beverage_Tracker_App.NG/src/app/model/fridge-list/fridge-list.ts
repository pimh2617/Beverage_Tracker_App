import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FridgeCard } from '../fridge-card/fridge-card';
import { Fridge } from '../../fridge';
import { FridgeService } from '../../services/fridge-service';


@Component({
  imports: [FridgeCard],
  selector: 'app-fridge-list',
  styleUrl: './fridge-list.css',
  templateUrl: './fridge-list.html',
})
export class FridgeList implements OnInit {
  constructor(private fridgeService: FridgeService, private cdr: ChangeDetectorRef) { }
  fridges: Fridge[] = []; // Initialized with an empty array
  ngOnInit(): void {
    this.fridgeService.getFridges().subscribe(
      fridges => {
        console.log('API response:', fridges);
        this.fridges = fridges;
        this.cdr.markForCheck();
      },
      error => {
        console.error('API error fetching fridges:', error);
      }
    )
  }
}
