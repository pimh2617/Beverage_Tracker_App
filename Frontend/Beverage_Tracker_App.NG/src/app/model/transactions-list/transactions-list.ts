import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { TransactionsCard } from '../transactions-card/transactions-card';
import { Transactions } from '../../transactions';
import { TransactionsService } from '../../services/transactions-service';


@Component({
  imports: [TransactionsCard],
  selector: 'app-transactions-list',
  styleUrl: './transactions-list.css',
  templateUrl: './transactions-list.html',
})
export class TransactionsList implements OnInit {
  constructor(private transactionsService: TransactionsService, private cdr: ChangeDetectorRef) { }
  transactions: Transactions[] = []; // Initialized with an empty array
  ngOnInit(): void {
    this.transactionsService.getTransactions().subscribe(
      transactions => {
        console.log('API response:', transactions);
        this.transactions = transactions;
        this.cdr.markForCheck();
      },
      error => {
        console.error('API error fetching transactions:', error);
      }
    )
  }
}
