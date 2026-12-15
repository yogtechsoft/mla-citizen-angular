import { Component } from '@angular/core';import { CommonModule } from '@angular/common';import { FormsModule } from '@angular/forms';import { Router } from '@angular/router';import { ApiService } from '../core/api.service';import { AuthService } from '../core/auth.service';
@Component({standalone:true,imports:[CommonModule,FormsModule],templateUrl:'./new-application.component.html'})
export class NewApplicationComponent{
 form={firstName:'',lastName:'',ward:'',constituency:'',queryText:''};busy=false;error='';success='';
 constructor(public router:Router,private api:ApiService,private auth:AuthService){this.form.firstName=this.auth.user?.firstName||'';this.form.lastName=this.auth.user?.lastName||'';}
 submit(){this.busy=true;this.api.submitApplication(this.form).subscribe({next:a=>{this.busy=false;this.success='निवेदन यशस्वीरीत्या सादर झाले.';this.router.navigate(['/application',a.applicationNumber]);},error:e=>{this.busy=false;this.error=e.error?.message||'निवेदन सादर करता आले नाही.';}});}
}
