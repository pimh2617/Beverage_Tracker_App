import { Routes } from '@angular/router';
import { BeveragesList } from './model/beverages-list/beverages-list';
import { UsersList } from './model/users-list/users-list';
import { LocationList } from './model/location-list/location-list';
import { TransactionsList } from './model/transactions-list/transactions-list';
import { FridgeList } from './model/fridge-list/fridge-list';
import { Landing } from './landing/landing';
import { Home } from './home/home';
import { Thanks } from './thanks/thanks';
import { Admin } from './admin/admin';
import { Leaderboard } from './leaderboard/leaderboard';

export const routes: Routes = [
    { path: '', component: Landing },
    { path: 'home/:id', component: Home },
    { path: 'thanks/:id', component: Thanks },
    { path: 'admin/:id', component: Admin },
    { path: 'leaderboard', component: Leaderboard },
    { path: 'beverages', component: BeveragesList },
    { path: 'users', component: UsersList },
    { path: 'location', component: LocationList },
    { path: 'transactions', component: TransactionsList },
    { path: 'fridge', component: FridgeList }
];