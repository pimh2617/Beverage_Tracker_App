import { ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { formatDate } from '@angular/common';
import { Users } from '../users';
import { Beverages } from '../beverages';
import { Fridge } from '../fridge';
import { Transactions } from '../transactions';
import { Location } from '../location';
import { UsersService } from '../services/users-service';
import { BeveragesService } from '../services/beverages-service';
import { FridgeService } from '../services/fridge-service';
import { TransactionsService } from '../services/transactions-service';
import { LocationService } from '../services/location-service';

@Component({
  imports: [FormsModule],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home implements OnInit {
  @Input() id!: number;

  constructor(
    private usersService: UsersService,
    private beveragesService: BeveragesService,
    private fridgeService: FridgeService,
    private transactionsService: TransactionsService,
    private locationService: LocationService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  user!: Users;
  users: Users[] = [];
  beverages: Beverages[] = [];
  fridges: Fridge[] = [];
  allFridges: Fridge[] = [];
  locations: Location[] = [];
  transactions: Transactions[] = [];
  locationId: number = 1;
  quantities: number[] = [];

  ngOnInit(): void {
    if (localStorage.getItem('locationId')) {
      this.locationId = Number(localStorage.getItem('locationId'));
    }
    this.usersService.getUser(this.id).subscribe(user => {
      this.user = user;
      this.cdr.markForCheck();
    });
    this.usersService.getUsers().subscribe(users => {
      this.users = users;
      this.cdr.markForCheck();
    });
    this.beveragesService.getBeverages().subscribe(beverages => {
      this.beverages = beverages;
      this.quantities = [];
      for (let beverage of beverages) {
        this.quantities.push(0);
      }
      this.cdr.markForCheck();
    });
    this.fridgeService.getFridges().subscribe(fridges => {
      this.allFridges = fridges;
      this.fridges = fridges.filter(fridge => fridge.locationId == this.locationId);
      this.cdr.markForCheck();
    });
    this.locationService.getLocations().subscribe(locations => {
      this.locations = locations;
      this.cdr.markForCheck();
    });
    this.transactionsService.getTransactions().subscribe(transactions => {
      this.transactions = transactions;
      this.cdr.markForCheck();
    });
  }

  changeLocation(): void {
    localStorage.setItem('locationId', String(this.locationId));
    this.fridges = this.allFridges.filter(fridge => fridge.locationId == this.locationId);
    for (let i = 0; i < this.quantities.length; i++) {
      this.quantities[i] = 0;
    }
  }

  getStock(beverageId: number): number {
    for (let fridge of this.fridges) {
      if (fridge.beverageId == beverageId) {
        return fridge.stock;
      }
    }
    return 0;
  }

  getOutOfStockCount(): number {
    let count = 0;
    for (let beverage of this.beverages) {
      if (this.getStock(beverage.beverageId) == 0) {
        count++;
      }
    }
    return count;
  }

  add(index: number): void {
    if (this.quantities[index] < this.getStock(this.beverages[index].beverageId)) {
      this.quantities[index]++;
    }
  }

  remove(index: number): void {
    if (this.quantities[index] > 0) {
      this.quantities[index]--;
    }
  }

  getTotalItems(): number {
    let total = 0;
    for (let quantity of this.quantities) {
      total += quantity;
    }
    return total;
  }


  isThisMonth(date: string): boolean {
    let d = new Date(date);
    let now = new Date();
    return d.getMonth() == now.getMonth() && d.getFullYear() == now.getFullYear();
  }

  getUserTotalThisMonth(userId: number): number {
    let total = 0;
    for (let t of this.transactions) {
      if (t.userId == userId && this.isThisMonth(t.transactionDate)) {
        total += t.quantity;
      }
    }
    return total;
  }

  getConsumedThisMonth(): number {
    return this.getUserTotalThisMonth(this.id);
  }

  getPrice(beverageId: number): number {
    for (let beverage of this.beverages) {
      if (beverage.beverageId == beverageId) {
        return beverage.price;
      }
    }
    return 0;
  }

  getCostThisMonth(): number {
    let total = 0;
    for (let t of this.transactions) {
      if (t.userId == this.id && this.isThisMonth(t.transactionDate)) {
        total += t.quantity * this.getPrice(t.beverageId);
      }
    }
    return total;
  }

  getCostAllTime(): number {
    let total = 0;
    for (let t of this.transactions) {
      if (t.userId == this.id) {
        total += t.quantity * this.getPrice(t.beverageId);
      }
    }
    return total;
  }

  getFavorite(): string {
    let favoriteName = '-';
    let favoriteCount = 0;
    for (let beverage of this.beverages) {
      let count = 0;
      for (let t of this.transactions) {
        if (t.userId == this.id && t.beverageId == beverage.beverageId) {
          count += t.quantity;
        }
      }
      if (count > favoriteCount) {
        favoriteCount = count;
        favoriteName = beverage.beverageName;
      }
    }
    return favoriteName;
  }

  getLeaderboardPosition(): number {
    let myTotal = this.getUserTotalThisMonth(this.id);
    let position = 1;
    for (let user of this.users) {
      if (this.getUserTotalThisMonth(user.userId) > myTotal) {
        position++;
      }
    }
    return position;
  }


  submit(): void {
    let nextId = 1;
    for (let t of this.transactions) {
      if (t.transactionId >= nextId) {
        nextId = t.transactionId + 1;
      }
    }

    let date = formatDate(new Date(), "yyyy-MM-dd'T'HH:mm:ss", 'en-US');

    for (let i = 0; i < this.beverages.length; i++) {
      let beverage = this.beverages[i];
      let quantity = this.quantities[i];
      if (quantity > 0) {
        this.transactionsService.createTransaction({
          transactionId: nextId,
          transactionDate: date,
          userId: Number(this.id),
          beverageId: beverage.beverageId,
          quantity: quantity
        }).subscribe({
          error: (err) => console.error('Something went wrong: ', err)
        });
        nextId++;

        for (let fridge of this.fridges) {
          if (fridge.beverageId == beverage.beverageId) {
            fridge.stock = fridge.stock - quantity;
            this.fridgeService.updateFridge(fridge).subscribe({
              error: (err) => console.error('Something went wrong: ', err)
            });
          }
        }
      }
    }
    this.router.navigate(['thanks', this.id]);
  }

  goToAdmin(): void {
    this.router.navigate(['admin', this.id]);
  }

  logout(): void {
    this.router.navigate(['']);
  }
}