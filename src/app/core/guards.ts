import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';
export const authGuard: CanActivateFn = () => {
 const auth=inject(AuthService), router=inject(Router);
 if(auth.user) return true;
 return auth.restore().toPromise().then(()=>true).catch(()=>router.createUrlTree(['/citizen-login']));
};
