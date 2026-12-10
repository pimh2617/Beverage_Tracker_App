import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Users } from '../users';
import { Location } from '../location';
import { UsersService } from '../services/users-service';
import { LocationService } from '../services/location-service';

@Component({
  imports: [FormsModule],
  selector: 'app-landing',
  styleUrl: './landing.css',
  templateUrl: './landing.html',
})
export class Landing implements OnInit {
  constructor(
    private usersService: UsersService,
    private locationService: LocationService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  users: Users[] = [];
  locations: Location[] = [];
  selectedUserId: number = 0;
  locationId: number = 1;
  pin1: string = '';
  pin2: string = '';
  pin3: string = '';
  pin4: string = '';
  error: string = '';

  ngOnInit(): void {
    if (localStorage.getItem('locationId')) {
      this.locationId = Number(localStorage.getItem('locationId'));
    }
    this.usersService.getUsers().subscribe({
      next: (users) => {
        this.users = users;
        this.users.sort((a, b) => a.userName.localeCompare(b.userName));
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('API error fetching users', error);
      }
    });
    this.locationService.getLocations().subscribe({
      next: (locations) => {
        this.locations = locations;
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('API error fetching locations', error);
      }
    });
  }

  changeLocation(): void {
    localStorage.setItem('locationId', String(this.locationId));
  }

  nextBox(value: string, box: HTMLInputElement): void {
    if (value != '') {
      box.focus();
    }
  }

  previousBox(value: string, box: HTMLInputElement): void {
    if (value == '') {
      box.focus();
    }
  }

  unlock(): void {
    if (this.selectedUserId == 0) {
      this.error = 'Please choose a user';
      return;
    }
    let pin = this.pin1 + this.pin2 + this.pin3 + this.pin4;
    for (let user of this.users) {
      if (user.userId == this.selectedUserId) {
        if (Number(pin) == user.userPin) {
          this.router.navigate(['home', user.userId]);
          return;
        }
      }
    }
    this.error = 'Wrong PIN';
  }

  goToLeaderboard(): void {
    this.router.navigate(['leaderboard']);
  }
}