import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Users } from '../users';
import { Transactions } from '../transactions';
import { UsersService } from '../services/users-service';
import { TransactionsService } from '../services/transactions-service';

@Component({
  imports: [FormsModule],
  selector: 'app-leaderboard',
  styleUrl: './leaderboard.css',
  templateUrl: './leaderboard.html',
})
export class Leaderboard implements OnInit {
  constructor(
    private usersService: UsersService,
    private transactionsService: TransactionsService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  users: Users[] = [];
  transactions: Transactions[] = [];
  period: string = 'month';

  ngOnInit(): void {
    this.usersService.getUsers().subscribe(users => {
      this.users = users;
      this.cdr.markForCheck();
    });
    this.transactionsService.getTransactions().subscribe(transactions => {
      this.transactions = transactions;
      this.cdr.markForCheck();
    });
  }

  isThisMonth(date: string): boolean {
    let d = new Date(date);
    let now = new Date();
    return d.getMonth() == now.getMonth() && d.getFullYear() == now.getFullYear();
  }

  getTotal(userId: number): number {
    let total = 0;
    for (let t of this.transactions) {
      if (t.userId == userId) {
        if (this.period == 'all' || this.isThisMonth(t.transactionDate)) {
          total += t.quantity;
        }
      }
    }
    return total;
  }

  getSortedUsers(): Users[] {
    this.users.sort((a, b) => this.getTotal(b.userId) - this.getTotal(a.userId));
    return this.users;
  }

  back(): void {
    this.router.navigate(['']);
  }
}