import { Component, Input } from '@angular/core';
import { Location } from '../../location';
import { LocationService } from '../../services/location-service';

@Component({
  imports: [],
  selector: 'app-location-card',
  styleUrl: './location-card.css',
  templateUrl: './location-card.html',
})
export class LocationCard {
  constructor(private locationService: LocationService) { }
  @Input() location!: Location;
  deleteLocation() {
    this.locationService.deleteLocation(this.location.locationId).subscribe();
  }
}