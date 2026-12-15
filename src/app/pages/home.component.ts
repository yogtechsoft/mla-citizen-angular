import { Component,OnInit } from '@angular/core';import { CommonModule } from '@angular/common';import { RouterLink } from '@angular/router';import { ApiService } from '../core/api.service';import { AuthService } from '../core/auth.service';import { Dashboard } from '../core/models';
@Component({standalone:true,imports:[CommonModule,RouterLink],templateUrl:'./home.component.html'})
export class HomeComponent implements OnInit{
 data:Dashboard={};constructor(public auth:AuthService,private api:ApiService){}
 ngOnInit(){const role=this.auth.user?.role||'ROLE_CITIZEN';(role==='ROLE_CITIZEN'?this.api.citizenDashboard():this.api.dashboard(role)).subscribe({next:d=>this.data=d});}
}
