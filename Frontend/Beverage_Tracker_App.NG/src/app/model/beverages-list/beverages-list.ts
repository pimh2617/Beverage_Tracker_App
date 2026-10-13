import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { BeveragesCard } from '../beverages-card/beverages-card';
import { Beverages } from '../../beverages';
import { BeveragesService } from '../../services/beverages-service';


@Component({
  imports: [BeveragesCard],
  selector: 'app-beverages-list',
  styleUrl: './beverages-list.css',
  templateUrl: './beverages-list.html',
})
export class BeveragesList implements OnInit {
  constructor(private beveragesService: BeveragesService, private cdr: ChangeDetectorRef) { }
  beverages: Beverages[] = []; // Initialized with an empty array
  ngOnInit(): void {
    this.beveragesService.getBeverages().subscribe(
      beverages => {
        console.log('API response:', beverages);
        this.beverages = beverages;
        this.cdr.markForCheck();
      },
      error => {
        console.error('API error fetching beverages:', error);
      }
    )
  }
}
