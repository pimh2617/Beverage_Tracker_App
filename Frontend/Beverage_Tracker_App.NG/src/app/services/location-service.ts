import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Location } from '../location';

@Injectable({
  providedIn: 'root',
})
export class LocationService {
  baseUrl: string = "http://localhost:5118/api/location";

  constructor(private http: HttpClient) { }

  getLocations(): Observable<Location[]> {
    return this.http.get<Location[]>(this.baseUrl);
  }
  getLocation(id: number): Observable<Location> {
    return this.http.get<Location>(`${this.baseUrl}/${id}`);
  }
  createLocation(location: Location): Observable<any> {
    return this.http.post(this.baseUrl, location);
  }
  updateLocation(location: Location): Observable<any> {
    return this.http.put(this.baseUrl, location);
  }
  deleteLocation(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}
