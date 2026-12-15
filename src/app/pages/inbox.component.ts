import { Component,OnInit } from '@angular/core';import { CommonModule } from '@angular/common';import { ApiService } from '../core/api.service';import { HistoryItem } from '../core/models';
@Component({standalone:true,imports:[CommonModule],templateUrl:'./inbox.component.html'})
export class InboxComponent implements OnInit{
 messages:HistoryItem[]=[];constructor(private api:ApiService){}
 ngOnInit(){this.api.inbox().subscribe(x=>this.messages=x.messages||[]);}
}
