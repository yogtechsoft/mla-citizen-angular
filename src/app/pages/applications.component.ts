import { Component,OnInit } from '@angular/core';import { CommonModule } from '@angular/common';import { RouterLink } from '@angular/router';import { ApiService } from '../core/api.service';import { Application } from '../core/models';
@Component({standalone:true,imports:[CommonModule,RouterLink],templateUrl:'./applications.component.html'})
export class ApplicationsComponent implements OnInit{
 items:Application[]=[];constructor(private api:ApiService){}
 ngOnInit(){this.api.citizenApplications().subscribe(x=>this.items=x);}
 label(s:string){return ({SUBMITTED:'सादर केले',WARD_APPROVED:'प्रभाग मंजूर',SENIOR_APPROVED:'वरिष्ठ मंजूर',APPROVED:'मंजूर',REJECTED_WARD:'नामंजूर',REJECTED_SENIOR:'नामंजूर',REJECTED_MLA:'नामंजूर'} as any)[s]||s;}
 statusClass(s:string){return s==='APPROVED'?'approved':s.startsWith('REJECTED')?'rejected':'pending';}
}
