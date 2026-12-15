import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, switchMap, tap } from 'rxjs';
import { API_BASE_URL } from './config';
import { Application, Dashboard, HistoryItem, User } from './models';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private csrfToken = '';
  constructor(private http: HttpClient) {}
  private url(path: string): string { return `${API_BASE_URL}${path}`; }

  private csrf(): Observable<{token: string}> {
    return this.http.get<{token: string}>(this.url('/auth/csrf')).pipe(
      tap(r => this.csrfToken = r.token)
    );
  }
  private post<T>(path: string, body: unknown): Observable<T> {
    const send = () => this.http.post<T>(this.url(path), body, {
      headers: new HttpHeaders({'X-XSRF-TOKEN': this.csrfToken})
    });
    return (this.csrfToken ? new Observable<void>(s => { s.next(); s.complete(); }) : this.csrf().pipe(switchMap(() => new Observable<void>(s => { s.next(); s.complete(); })))).pipe(switchMap(send));
  }
  login(mobile: string, password: string): Observable<User> {
    return this.post<User>('/auth/login', {mobile, password});
  }
  register(data: {firstName:string;lastName:string;mobile:string;email:string;password:string}): Observable<User> {
    return this.post<User>('/auth/register', data);
  }
  me(): Observable<User> { return this.http.get<User>(this.url('/auth/me')); }
  logout(): Observable<void> { return this.post<void>('/auth/logout', {}); }

  citizenDashboard(): Observable<Dashboard> { return this.http.get<Dashboard>(this.url('/citizen/dashboard')); }
  citizenApplications(): Observable<Application[]> { return this.http.get<Application[]>(this.url('/citizen/applications')); }
  submitApplication(data: object): Observable<Application> { return this.post<Application>('/citizen/applications', data); }
  application(number: string): Observable<Application> { return this.http.get<Application>(this.url(`/citizen/applications/${encodeURIComponent(number)}`)); }
  history(number: string): Observable<HistoryItem[]> { return this.http.get<HistoryItem[]>(this.url(`/citizen/applications/${encodeURIComponent(number)}/history`)); }
  inbox(): Observable<{applications: Application[]; messages: HistoryItem[]}> { return this.http.get<{applications: Application[]; messages: HistoryItem[]}>(this.url('/citizen/inbox')); }
  pdf(number: string): Observable<Blob> { return this.http.get(this.url(`/citizen/applications/${encodeURIComponent(number)}/pdf`), {responseType:'blob'}); }

  dashboard(role: string): Observable<Dashboard> {
    const p = role === 'ROLE_WARD_OFFICER' ? '/officer/ward/dashboard' : role === 'ROLE_SENIOR_OFFICER' ? '/officer/senior/dashboard' : '/admin/dashboard';
    return this.http.get<Dashboard>(this.url(p));
  }
  officerApplications(role: string): Observable<Application[]> {
    const p = role === 'ROLE_WARD_OFFICER' ? '/officer/ward/applications' : role === 'ROLE_SENIOR_OFFICER' ? '/officer/senior/applications' : '/admin/pending';
    return this.http.get<Application[]>(this.url(p));
  }
  allApplications(): Observable<Application[]> { return this.http.get<Application[]>(this.url('/admin/applications')); }
  decide(role: string, number: string, action: string, remarks: string): Observable<unknown> {
    const p = role === 'ROLE_WARD_OFFICER' ? `/officer/ward/applications/${number}/decision` :
      role === 'ROLE_SENIOR_OFFICER' ? `/officer/senior/applications/${number}/decision` : `/admin/applications/${number}/decision`;
    return this.post(p, {action, remarks});
  }
}
