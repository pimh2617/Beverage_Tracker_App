import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BeveragesCard } from './model/beverages-card/beverages-card';
import { LocationCard } from './model/location-card/location-card';
import { UsersCard } from './model/users-card/users-card';
import { FridgeCard } from './model/fridge-card/fridge-card';
import { TransactionsCard } from './model/transactions-card/transactions-card';
import { UsersList } from './model/users-list/users-list';
import { FridgeList } from './model/fridge-list/fridge-list';
import { TransactionsList } from './model/transactions-list/transactions-list';
import { LocationList } from './model/location-list/location-list';
import { BeveragesList } from './model/beverages-list/beverages-list';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterOutlet, RouterLink, BeveragesCard, LocationCard, UsersCard, FridgeCard, TransactionsCard, UsersList, BeveragesList, FridgeList, LocationList, TransactionsList],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Beverage_Tracker_App.NG');
}
