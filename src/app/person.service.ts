import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Person } from './person';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PersonService {

  constructor(private http: HttpClient) { }

  personsUrl = environment.apiUrl + '/persons';
  personUrl = environment.apiUrl + '/person/';
  newPersonUrl = environment.apiUrl + '/newperson';
  headers = {headers: new HttpHeaders({ Authorization: 'Basic ' + btoa(environment.AuthorizationUsername + ':' + environment.AuthorizationPassword) })};

  getPersons(): Observable<Person[]> {
    return this.http.get<Person[]>(this.personsUrl, this.headers); 
  }

  showPerson(id: number): Observable<Person> {
   
    return this.http.get<Person>(this.personUrl + id, this.headers); 
  }

  updatePerson(id: number, name: string, username: string, password: string) {
    return this.http.put<number>(this.personUrl + id,
       {
         'Name': name,
         'Username': username,
         'Password': password
       },
       this.headers
     );
   }

   addPerson(name: string, username: string, password: string) {
    return this.http.post<number>(this.newPersonUrl,{
            'Name': name,
            'Username': username,
            'Password': password
          },
          this.headers
    );
  }

  deletePerson(id: number) : Observable<string> {
    return this.http.delete<string>( this.personUrl + id ,this.headers);
   }

}
