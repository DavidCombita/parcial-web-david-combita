import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, concat, EMPTY, map, Observable, shareReplay, timeout } from 'rxjs';
import { Usuario, UsuarioDto } from '../models/usuario';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly requestTimeoutMs = 3000;
  private readonly http = inject(HttpClient);
  private readonly usersUrl =
    'https://gist.githubusercontent.com/caev03/628509e0b3fe41dd44f6a2ab09d81ef9/raw/f847eafbecca47287ff0faec4de1329b874f5711/users.json';
  private readonly fallbackUrl = '/data/users.mock.json';

  private readonly users$ = concat(
    this.http
      .get<UsuarioDto[]>(this.fallbackUrl)
      .pipe(map((users) => users.map((user) => Usuario.fromDto(user)))),
    this.http.get<UsuarioDto[]>(this.usersUrl).pipe(
      timeout(this.requestTimeoutMs),
      map((users) => users.map((user) => Usuario.fromDto(user))),
      catchError(() => EMPTY),
    ),
  ).pipe(
    shareReplay({ bufferSize: 1, refCount: true }),
  );

  getUsers(): Observable<Usuario[]> {
    return this.users$;
  }
}
