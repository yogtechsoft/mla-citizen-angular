import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../core/auth.service';
@Component({standalone:true,imports:[CommonModule,FormsModule,RouterLink],templateUrl:'./login.component.html'})
export class LoginComponent {
 mobile='';password='';error='';busy=false;
 constructor(private auth:AuthService,private router:Router){}
 submit(){this.busy=true;this.error='';this.auth.login(this.mobile,this.password).subscribe({next:u=>{this.busy=false;this.router.navigate([u.role==='ROLE_CITIZEN'?'/home':'/officer']);},error:e=>{this.busy=false;this.error=e.status===401?'मोबाईल नंबर किंवा पासवर्ड चुकीचा आहे.':'लॉगिन करता आले नाही. API URL आणि सर्व्हर तपासा.';}});}
}
