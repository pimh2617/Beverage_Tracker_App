import { ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { Router } from '@angular/router';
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
  imports: [FormsModule, DatePipe],
  selector: 'app-admin',
  styleUrl: './admin.css',
  templateUrl: './admin.html',
})
export class Admin implements OnInit {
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
  newUnits: number[] = [];
  transactions: Transactions[] = [];
  locationId: number = 1;
  selectedUser: Users | null = null;
  message: string = '';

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
      this.newUnits = [];
      for (let beverage of beverages) {
        this.newUnits.push(0);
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
      this.transactions.sort((a, b) => new Date(b.transactionDate).getTime() - new Date(a.transactionDate).getTime());
      this.cdr.markForCheck();
    });
  }

  changeLocation(): void {
    localStorage.setItem('locationId', String(this.locationId));
    this.fridges = this.allFridges.filter(fridge => fridge.locationId == this.locationId);
    this.message = '';
  }

  getBeverageName(beverageId: number): string {
    for (let beverage of this.beverages) {
      if (beverage.beverageId == beverageId) {
        return beverage.beverageName;
      }
    }
    return '';
  }

  getStock(beverageId: number): number {
    for (let fridge of this.fridges) {
      if (fridge.beverageId == beverageId) {
        return fridge.stock;
      }
    }
    return 0;
  }

  addUnits(index: number): void {
    let beverage = this.beverages[index];
    let amount = this.newUnits[index];
    if (amount <= 0) {
      return;
    }
    for (let fridge of this.fridges) {
      if (fridge.beverageId == beverage.beverageId) {
        fridge.stock = amount;
        this.save(fridge);
        this.newUnits[index] = 0;
        return;
      }
    }
    let nextId = 1;
    for (let fridge of this.allFridges) {
      if (fridge.fridgeId >= nextId) {
        nextId = fridge.fridgeId + 1;
      }
    }
    let newFridge: Fridge = {
      fridgeId: nextId,
      locationId: this.locationId,
      beverageId: beverage.beverageId,
      stock: amount
    };
    this.fridgeService.createFridge(newFridge).subscribe({
      next: () => {
        this.fridges.push(newFridge);
        this.allFridges.push(newFridge);
        this.newUnits[index] = 0;
        this.message = 'Units added';
        this.cdr.markForCheck();
      },
      error: (err) => console.error('Something went wrong: ', err)
    });
  }

  save(fridge: Fridge): void {
    this.fridgeService.updateFridge(fridge).subscribe({
      next: () => {
        this.message = 'Saved';
        this.cdr.markForCheck();
      },
      error: (err) => console.error('Something went wrong: ', err)
    });
  }

  savePrice(beverage: Beverages): void {
    this.beveragesService.updateBeverage(beverage).subscribe({
      next: () => {
        this.message = 'Price saved';
        this.cdr.markForCheck();
      },
      error: (err) => console.error('Something went wrong: ', err)
    });
  }

  getUserName(userId: number): string {
    for (let user of this.users) {
      if (user.userId == userId) {
        return user.userName;
      }
    }
    return '';
  }

  getUserCount(userId: number): number {
    let total = 0;
    for (let t of this.transactions) {
      if (t.userId == userId) {
        total += t.quantity;
      }
    }
    return total;
  }

  getUserItemCount(userId: number, beverageId: number): number {
    let total = 0;
    for (let t of this.transactions) {
      if (t.userId == userId && t.beverageId == beverageId) {
        total += t.quantity;
      }
    }
    return total;
  }

  deleteTransaction(t: Transactions): void {
    if (confirm('Delete this transaction?')) {
      this.transactionsService.deleteTransaction(t.transactionId).subscribe({
        next: () => {
          this.transactions = this.transactions.filter(item => item.transactionId != t.transactionId);
          this.message = 'Transaction deleted';
          this.cdr.markForCheck();
        },
        error: (err) => console.error('Something went wrong: ', err)
      });
    }
  }

  selectUser(user: Users): void {
    this.selectedUser = user;
  }

  toggleAdmin(user: Users): void {
    user.isAdmin = !user.isAdmin;
    this.usersService.updateUser(user).subscribe({
      next: () => {
        if (user.isAdmin) {
          this.message = user.userName + ' is now an admin';
        } else {
          this.message = user.userName + ' is no longer an admin';
        }
        this.cdr.markForCheck();
      },
      error: (err) => console.error('Something went wrong: ', err)
    });
  }

  back(): void {
    this.router.navigate(['home', this.id]);
  }
}