import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Vaga } from './models/Vagas.model';

@Injectable({
  providedIn: 'root',
})
export class VagasService {

  private url = 'http://localhost:3000/vagas';

  constructor(private http: HttpClient) {}

  getVagas(): Observable<Vaga[]> {
    return this.http.get<Vaga[]>(this.url);
  }

  cadastrarVaga(vaga: Vaga): Observable<Vaga> {
    return this.http.post<Vaga>(this.url, vaga);
  }

  atualizarVaga(id: number, vaga: Vaga): Observable<Vaga> {
    return this.http.put<Vaga>(`${this.url}/${id}`, vaga);
  }

  removerVaga(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
