
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environment/environment';

@Injectable({
  providedIn: 'root'
})
export class RequestServiceService {

  constructor(
   private httpClint:HttpClient
  ) { 

  }

  public get(endpoint:string): Observable<any> {
    return this.httpClint.get<any>(environment.becendUarel + endpoint)
  }
}
