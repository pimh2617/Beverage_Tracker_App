import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Transactions } from '../transactions';

@Injectable({
  providedIn: 'root',
})
export class TransactionsService {
  baseUrl: string = "http://localhost:5118/api/transactions";

  constructor(private http: HttpClient) { }

  getTransactions(): Observable<Transactions[]> {
    return this.http.get<Transactions[]>(this.baseUrl);
  }
  getTransaction(id: number): Observable<Transactions> {
    return this.http.get<Transactions>(`${this.baseUrl}/${id}`);
  }
  createTransaction(transaction: Transactions): Observable<any> {
    return this.http.post(this.baseUrl, transaction);
  }
  updateTransaction(transaction: Transactions): Observable<any> {
    return this.http.put(this.baseUrl, transaction);
  }
  deleteTransaction(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}
