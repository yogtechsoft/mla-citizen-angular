import { Component } from '@angular/core';
import { Router, RouterOutlet, RouterLink, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from './core/auth.service';
import { filter } from 'rxjs';
@Component({
 selector:'app-root', standalone:true, imports:[CommonModule,RouterOutlet,RouterLink],
 templateUrl: './app.component.html'
})
export class AppComponent {
 constructor(public auth:AuthService, private router:Router) {
  this.router.events.pipe(filter(e=>e instanceof NavigationEnd)).subscribe(()=>{});
 }
 signOut(){this.auth.logout().subscribe({next:()=>this.router.navigate(['/citizen-login']),error:()=>this.router.navigate(['/citizen-login'])});}
}
