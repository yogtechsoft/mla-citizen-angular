import { Injectable } from '@angular/core';
import { BehaviorSubject, tap } from 'rxjs';
import { ApiService } from './api.service';
import { User } from './models';
@Injectable({providedIn:'root'})
export class AuthService {
  private current = new BehaviorSubject<User | null>(null);
  user$ = this.current.asObservable();
  get user(): User | null { return this.current.value; }
  constructor(private api: ApiService) {}
  login(mobile:string,password:string) { return this.api.login(mobile,password).pipe(tap(u=>this.current.next(u))); }
  register(data:{firstName:string;lastName:string;mobile:string;email:string;password:string}) { return this.api.register(data).pipe(tap(u=>this.current.next(u))); }
  restore() { return this.api.me().pipe(tap(u=>this.current.next(u))); }
  logout() { return this.api.logout().pipe(tap(()=>this.current.next(null))); }
  setUser(u:User) { this.current.next(u); }
}
