import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { HelperService } from '../helper/helper.service';


let headers: HttpHeaders = new HttpHeaders({ 'Content-Type': 'application/json', });


@Injectable({
  providedIn: 'root'
})
export class UserService {

  apiURL: string = environment.apiUrl
  baseURL: string = environment.baseUrl

  constructor(private http: HttpClient) { }



  getUserInfo(): Observable<any> {


    if (localStorage.getItem('token')) {
      headers = headers.append('x-access-token', localStorage.getItem('token'))
    }

    return this.http.get<any>(`${environment.apiUrl}/profile`, { headers });

  }
}
