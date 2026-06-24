import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../service/auth.service';

export const basicAuthInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const authHeader = authService.getAuthHeader();
  
  if (authHeader && req.url.startsWith('http://localhost:8080/api/v1')) {
    const clonedReq = req.clone({
      headers: req.headers.set('Authorization', authHeader)
    });
    return next(clonedReq);
  }
  
  return next(req);
};
