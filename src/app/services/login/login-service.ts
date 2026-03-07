import { Inject, Injectable } from '@angular/core';
import { API_URL } from '../../shared/api-url';
import { HttpClient } from '@angular/common/http';
import { catchError, map, throwError } from 'rxjs';
import { ApiResponse } from '../../interfaces/apiResponse/api-response';

@Injectable({
  providedIn: 'root',
})
export class LoginServices {
  constructor(
    @Inject(API_URL) private url: string,
    private server: HttpClient,
  ) {}

  public login() {
    return this.server.get(this.url + '').pipe(
      map((response) => {
        return response as ApiResponse<boolean>;
      }),
      catchError((error) => {
        return throwError(() => error);
      }),
    );
  }
}
