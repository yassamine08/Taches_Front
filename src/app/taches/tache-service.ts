
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Tache } from './tache.model';

@Injectable({
  providedIn: 'root'
})
export class TacheService {
  private readonly http = inject(HttpClient);
  private readonly url = '/taches';

  lister(): Observable<Tache[]> {
    return this.http.get<Tache[]>(this.url);
  }

  trouver(id: number): Observable<Tache> {
    return this.http.get<Tache>(`${this.url}/${id}`);
  }

  creer(titre: string): Observable<Tache> {
    return this.http.post<Tache>(this.url, { titre });
  }
}
