import { Component,OnInit } from '@angular/core';import { CommonModule } from '@angular/common';import { FormsModule } from '@angular/forms';import { ApiService } from '../core/api.service';import { AuthService } from '../core/auth.service';import { Application,Dashboard } from '../core/models';
@Component({standalone:true,imports:[CommonModule,FormsModule],templateUrl:'./officer.component.html'})
export class OfficerComponent implements OnInit{
 items:Application[]=[];allItems:Application[]=[];stats:Dashboard={};remarks:Record<string,string>={};notice='';error='';
 constructor(public auth:AuthService,private api:ApiService){}
 ngOnInit(){this.refresh();}
 refresh(){const role=this.auth.user?.role||'';this.api.dashboard(role).subscribe(x=>this.stats=x);this.api.officerApplications(role).subscribe(x=>this.items=x);}
 loadAll(){this.api.allApplications().subscribe(x=>this.allItems=x);}
 decide(a:Application,action:string){const r=this.remarks[a.applicationNumber]||'';if(r.trim().length<3){this.error='कृपया किमान 3 अक्षरांचे Remarks लिहा.';return;}this.error='';this.api.decide(this.auth.user?.role||'',a.applicationNumber,action,r).subscribe({next:()=>{this.notice='निर्णय नोंदवला गेला.';this.refresh();},error:e=>this.error=e.error?.error||'निर्णय नोंदवता आला नाही.'});}
}
