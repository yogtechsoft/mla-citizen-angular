import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login.component';
import { RegisterComponent } from './pages/register.component';
import { HomeComponent } from './pages/home.component';
import { NewApplicationComponent } from './pages/new-application.component';
import { ApplicationsComponent } from './pages/applications.component';
import { DetailComponent } from './pages/detail.component';
import { InboxComponent } from './pages/inbox.component';
import { OfficerComponent } from './pages/officer.component';
import { authGuard } from './core/guards';
export const routes: Routes = [
 {path:'login',component:LoginComponent},{path:'register',component:RegisterComponent},
 {path:'home',component:HomeComponent,canActivate:[authGuard]},
 {path:'new-application',component:NewApplicationComponent,canActivate:[authGuard]},
 {path:'applications',component:ApplicationsComponent,canActivate:[authGuard]},
 {path:'application/:number',component:DetailComponent,canActivate:[authGuard]},
 {path:'inbox',component:InboxComponent,canActivate:[authGuard]},
 {path:'officer',component:OfficerComponent,canActivate:[authGuard]},
 {path:'',pathMatch:'full',redirectTo:'login'},{path:'**',redirectTo:'login'}
];
