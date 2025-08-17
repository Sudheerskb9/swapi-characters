import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CharacterserviceService {

  private apiUrl = 'https://swapi.py4e.com/api/people/';

  constructor(private http: HttpClient) {}

  getAllCharacters(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  getCharacterById(id: string | null): Observable<any> {
    return this.http.get(`${this.apiUrl}${id}/`);
  }
}
