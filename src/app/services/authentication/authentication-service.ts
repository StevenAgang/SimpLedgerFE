import { Inject, Injectable } from '@angular/core';
import { API_URL } from '../../shared/api-url';
import { HttpClient } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';
import { GlobalErrorHandler } from '../../error/global-error-handler';
import { ApiResponse } from '../../interfaces/apiResponse/api-response';

@Injectable({
  providedIn: 'root',
})
export class AuthenticationService {
  email: string = '';
  id: number = 0;
  constructor(
    @Inject(API_URL) private url: string,
    private server: HttpClient,
  ) {}

  public authenticate(token: string): Observable<ApiResponse<{ id: number; email: string }>> {
    const urls = this.url + 'common/verification';

    return this.server.get(urls, { params: { token: token ?? '' } }).pipe(
      map((response) => {
        return response as ApiResponse<{ id: number; email: string }>;
      }),
      catchError((error) => {
        return throwError(() => new GlobalErrorHandler(error.error));
      }),
    );
  }

  public setEmail(email: string, id: number) {
    this.id = id;
    this.email = email;
  }

  public getEmail(): string {
    return this.email;
  }

  public getId() {
    return this.id;
  }
}
