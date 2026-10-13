import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { LocationCard } from '../location-card/location-card';
import { Location } from '../../location';
import { LocationService } from '../../services/location-service';


@Component({
  imports: [LocationCard],
  selector: 'app-location-list',
  styleUrl: './location-list.css',
  templateUrl: './location-list.html',
})
export class LocationList implements OnInit {
  constructor(private locationService: LocationService, private cdr: ChangeDetectorRef) { }
  locations: Location[] = []; // Initialized with an empty array
  ngOnInit(): void {
    this.locationService.getLocations().subscribe(
      locations => {
        console.log('API response:', locations);
        this.locations = locations;
        this.cdr.markForCheck();
      },
      error => {
        console.error('API error fetching locations:', error);
      }
    )
  }
}
