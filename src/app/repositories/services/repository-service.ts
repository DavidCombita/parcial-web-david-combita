import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, concat, EMPTY, map, Observable, shareReplay, timeout } from 'rxjs';
import { Repositorio, RepositorioDto } from '../models/repositorio';

@Injectable({
  providedIn: 'root',
})
export class RepositoryService {
  private readonly requestTimeoutMs = 3000;
  private readonly http = inject(HttpClient);
  private readonly repositoriesUrl =
    'https://gist.githubusercontent.com/caev03/628509e0b3fe41dd44f6a2ab09d81ef9/raw/f847eafbecca47287ff0faec4de1329b874f5711/repositories.json';
  private readonly fallbackUrl = '/data/repositories.mock.json';

  private readonly repositories$ = concat(
    this.http
      .get<RepositorioDto[]>(this.fallbackUrl)
      .pipe(map((repositories) => repositories.map((repository) => Repositorio.fromDto(repository)))),
    this.http.get<RepositorioDto[]>(this.repositoriesUrl).pipe(
      timeout(this.requestTimeoutMs),
      map((repositories) => repositories.map((repository) => Repositorio.fromDto(repository))),
      catchError(() => EMPTY),
    ),
  ).pipe(
    shareReplay({ bufferSize: 1, refCount: true }),
  );

  getRepositories(): Observable<Repositorio[]> {
    return this.repositories$;
  }
}
