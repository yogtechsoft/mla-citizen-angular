import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login.component';
import { WelcomeComponent } from './pages/welcome.component';
import { RegisterComponent } from './pages/register.component';
import { HomeComponent } from './pages/home.component';
import { NewApplicationComponent } from './pages/new-application.component';
import { ApplicationsComponent } from './pages/applications.component';
import { DetailComponent } from './pages/detail.component';
import { InboxComponent } from './pages/inbox.component';
import { OfficerComponent } from './pages/officer.component';
import { authGuard } from './core/guards';
export const routes: Routes = [
 {path:'',pathMatch:'full',component:WelcomeComponent},
 {path:'citizen-login',component:LoginComponent,data:{audience:'citizen'}},
 {path:'ward-login',component:LoginComponent,data:{audience:'ward'}},
 {path:'login',pathMatch:'full',redirectTo:'citizen-login'},{path:'register',component:RegisterComponent},
 {path:'home',component:HomeComponent,canActivate:[authGuard]},
 {path:'new-application',component:NewApplicationComponent,canActivate:[authGuard]},
 {path:'applications',component:ApplicationsComponent,canActivate:[authGuard]},
 {path:'application/:number',component:DetailComponent,canActivate:[authGuard]},
 {path:'inbox',component:InboxComponent,canActivate:[authGuard]},
 {path:'officer',component:OfficerComponent,canActivate:[authGuard]},
 {path:'**',redirectTo:''}
];
