import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { UserInterfeis } from '../interfeisis/usersinterfes';
import { RequestInterfeis } from '../interfeisis/requestInterfeis';
import { environment } from '../../envarments/envaiments';

@Injectable({
  providedIn: 'root'
})
export class RequestservisService {

  constructor(private http:HttpClient) { }



  public getUsers():Observable<Array<UserInterfeis>>{
    return this.http.get<RequestInterfeis>(environment.becendUarel + 'users')
    .pipe(map((data:RequestInterfeis) =>{
      return data.users;
    }))
  }


  
}


