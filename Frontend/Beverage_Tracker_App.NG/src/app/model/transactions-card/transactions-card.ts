import { Component, Input } from '@angular/core';
import { Transactions } from '../../transactions';
import { TransactionsService } from '../../services/transactions-service';

@Component({
  imports: [],
  selector: 'app-transactions-card',
  styleUrl: './transactions-card.css',
  templateUrl: './transactions-card.html',
})
export class TransactionsCard {
  constructor(private transactionsService: TransactionsService) { }
  @Input() transaction!: Transactions;
  deleteTransaction() {
    this.transactionsService.deleteTransaction(this.transaction.transactionId).subscribe();
  }
}