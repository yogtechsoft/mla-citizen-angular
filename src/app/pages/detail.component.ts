import { Component,OnInit } from '@angular/core';import { CommonModule } from '@angular/common';import { ActivatedRoute } from '@angular/router';import { ApiService } from '../core/api.service';import { Application,HistoryItem } from '../core/models';
@Component({standalone:true,imports:[CommonModule],templateUrl:'./detail.component.html'})
export class DetailComponent implements OnInit{
 app?:Application;history:HistoryItem[]=[];number='';
 constructor(private route:ActivatedRoute,private api:ApiService){}
 ngOnInit(){this.number=this.route.snapshot.paramMap.get('number')||'';this.api.application(this.number).subscribe(a=>this.app=a);this.api.history(this.number).subscribe(h=>this.history=h);}
 label(s:string){return ({SUBMITTED:'सादर केले',WARD_APPROVED:'प्रभाग अधिकाऱ्यांची मान्यता',SENIOR_APPROVED:'वरिष्ठ अधिकाऱ्यांची मान्यता',APPROVED:'अंतिम मंजूर',REJECTED_WARD:'प्रभाग स्तरावर नामंजूर',REJECTED_SENIOR:'वरिष्ठ स्तरावर नामंजूर',REJECTED_MLA:'प्रशासक स्तरावर नामंजूर'} as any)[s]||s;}
 progress(s:string){return s==='SUBMITTED'?25:s==='WARD_APPROVED'?50:s==='SENIOR_APPROVED'?75:100;}
 download(){this.api.pdf(this.number).subscribe(blob=>{const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=this.number+'.pdf';a.click();URL.revokeObjectURL(url);});}
}
