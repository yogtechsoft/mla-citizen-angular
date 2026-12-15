import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';import { FormsModule } from '@angular/forms';import { Router,RouterLink } from '@angular/router';import { AuthService } from '../core/auth.service';
@Component({standalone:true,imports:[CommonModule,FormsModule,RouterLink],templateUrl:'./register.component.html'})
export class RegisterComponent{
 form={firstName:'',lastName:'',mobile:'',email:'',password:''};error='';busy=false;
 constructor(private auth:AuthService,private router:Router){}
 submit(){this.busy=true;this.auth.register(this.form).subscribe({next:()=>{this.busy=false;this.router.navigate(['/home']);},error:e=>{this.busy=false;this.error=e.error?.error||'नोंदणी अयशस्वी. माहिती तपासा.';}});}
}
