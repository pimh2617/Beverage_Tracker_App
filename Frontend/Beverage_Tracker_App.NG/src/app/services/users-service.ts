import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Users } from '../users';

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  baseUrl: string = "http://localhost:5118/api/user";

  constructor(private http: HttpClient) { }

  getUsers(): Observable<Users[]> {
    return this.http.get<Users[]>(this.baseUrl);
  }
  getUser(id: number): Observable<Users> {
    return this.http.get<Users>(`${this.baseUrl}/${id}`);
  }
  createUser(user: Users): Observable<any> {
    return this.http.post(this.baseUrl, user);
  }
  updateUser(user: Users): Observable<any> {
    return this.http.put(this.baseUrl, user);
  }
  deleteUser(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}
