import { Inject, Injectable } from '@angular/core';
import { API_URL } from '../../shared/api-url';
import { HttpClient } from '@angular/common/http';
import { catchError, map, throwError } from 'rxjs';
import { ApiResponse } from '../../interfaces/apiResponse/api-response';
import { GlobalErrorHandler } from '../../error/global-error-handler';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor(
    @Inject(API_URL) private url: string,
    private server: HttpClient,
  ) {}

  public login(payload: { email: string; password: string }) {
    return this.server.post(this.url + 'user/login', payload, { withCredentials: true }).pipe(
      map((response) => {
        return response as ApiResponse<boolean>;
      }),
      catchError((error) => {
        return throwError(() => new GlobalErrorHandler(error.error));
      }),
    );
  }

  public register(payload: {}) {
    return this.server.post(this.url + 'user/register', payload, { withCredentials: true }).pipe(
      map((response) => {
        return response as ApiResponse<string>;
      }),
      catchError((error) => {
        return throwError(() => new GlobalErrorHandler(error.error));
      }),
    );
  }

  public googleCallBack() {
    return this.server.get(this.url + 'user/google-callback', { withCredentials: true }).pipe(
      map((response) => {
        return response as ApiResponse<boolean>;
      }),
      catchError((error) => {
        return throwError(() => new GlobalErrorHandler(error.error));
      }),
    );
  }

  public ActivateAccount(email: string) {
    return this.server.post(this.url + 'user/activate', { email: email }).pipe(
      map((response) => {
        return response as ApiResponse<string>;
      }),
      catchError((error) => {
        return throwError(() => new GlobalErrorHandler(error.error));
      }),
    );
  }

  public ResendCode(id: number) {
    return this.server.get(this.url + 'user/resend', { params: { id: id } }).pipe(
      map((response) => {
        return response as ApiResponse<null>;
      }),
      catchError((error) => {
        return throwError(() => new GlobalErrorHandler(error.error));
      }),
    );
  }

  public VerifyCode(id: number, code: number) {
    const payload = { id: id, code: code };
    return this.server.post(this.url + 'user/verify', payload, { withCredentials: true }).pipe(
      map((response) => {
        return response as ApiResponse<{ id: number; email: string }>;
      }),
      catchError((error) => {
        return throwError(() => new GlobalErrorHandler(error.error));
      }),
    );
  }
}
