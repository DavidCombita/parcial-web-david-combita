import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, concat, EMPTY, map, Observable, shareReplay, timeout } from 'rxjs';
import { DATA_SOURCE_CONFIG } from '../../core/config/data-source.config';
import { mapUsuarioDto } from '../mappers/usuario.mapper';
import { UsuarioDto } from '../models/usuario.dto';
import { Usuario } from '../models/usuario';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly http = inject(HttpClient);

  private readonly users$ = concat(
    this.http
      .get<UsuarioDto[]>(DATA_SOURCE_CONFIG.users.mockUrl)
      .pipe(map((users) => users.map(mapUsuarioDto))),
    this.http.get<UsuarioDto[]>(DATA_SOURCE_CONFIG.users.remoteUrl).pipe(
      timeout(DATA_SOURCE_CONFIG.requestTimeoutMs),
      map((users) => users.map(mapUsuarioDto)),
      catchError(() => EMPTY),
    ),
  ).pipe(
    shareReplay({ bufferSize: 1, refCount: true }),
  );

  getUsers(): Observable<Usuario[]> {
    return this.users$;
  }
}
