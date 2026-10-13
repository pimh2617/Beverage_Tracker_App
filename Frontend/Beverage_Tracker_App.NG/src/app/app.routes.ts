import { Routes } from '@angular/router';
import { BeveragesList } from './model/beverages-list/beverages-list';
import { UsersList } from './model/users-list/users-list';
import { LocationList } from './model/location-list/location-list';
import { TransactionsList } from './model/transactions-list/transactions-list';
import { FridgeList } from './model/fridge-list/fridge-list';

export const routes: Routes = [{ path: 'beverages', component: BeveragesList }, { path: 'users', component: UsersList }, { path: 'location', component: LocationList }, { path: 'transactions', component: TransactionsList }, { path: 'fridge', component: FridgeList }];
