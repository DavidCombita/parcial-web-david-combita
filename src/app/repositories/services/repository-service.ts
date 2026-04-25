import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, concat, EMPTY, map, Observable, shareReplay, timeout } from 'rxjs';
import { DATA_SOURCE_CONFIG } from '../../core/config/data-source.config';
import { mapRepositorioDto } from '../mappers/repositorio.mapper';
import { RepositorioDto } from '../models/repositorio.dto';
import { Repositorio } from '../models/repositorio';

@Injectable({
  providedIn: 'root',
})
export class RepositoryService {
  private readonly http = inject(HttpClient);

  private readonly repositories$ = concat(
    this.http
      .get<RepositorioDto[]>(DATA_SOURCE_CONFIG.repositories.mockUrl)
      .pipe(map((repositories) => repositories.map(mapRepositorioDto))),
    this.http.get<RepositorioDto[]>(DATA_SOURCE_CONFIG.repositories.remoteUrl).pipe(
      timeout(DATA_SOURCE_CONFIG.requestTimeoutMs),
      map((repositories) => repositories.map(mapRepositorioDto)),
      catchError(() => EMPTY),
    ),
  ).pipe(
    shareReplay({ bufferSize: 1, refCount: true }),
  );

  getRepositories(): Observable<Repositorio[]> {
    return this.repositories$;
  }
}
