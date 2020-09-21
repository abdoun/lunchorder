import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Meal } from './meal';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class MealService {

  constructor(private http: HttpClient) {   }

  mealsUrl = environment.apiUrl + '/meals';
  mealUrl = environment.apiUrl + '/meal/';
  newMealUrl = environment.apiUrl + '/newmeal';
  headers = {headers: new HttpHeaders({ Authorization: 'Basic ' + btoa(environment.AuthorizationUsername + ':' + environment.AuthorizationPassword) })};

  getMeals(): Observable<Meal[]> {
    return this.http.get<Meal[]>(this.mealsUrl, this.headers); 
  }

  showMeal(id: number): Observable<Meal> {
   
    return this.http.get<Meal>(this.mealUrl + id, this.headers); 
  }

  updateMeal(id: number, mealNo: number, name: string, price: number) {
   return this.http.put<number>(this.mealUrl + id,
      {
        'MealNo': mealNo,
        'Name': name,
        'Price': price
      },
      this.headers
    );
  }

  addMeal(mealNo: number, name: string, price: number) {
    return this.http.post<number>(this.newMealUrl,{
             'MealNo': mealNo,
             'Name': name,
             'Price': price
          },
          this.headers
    );
  }

  deleteMeal(id: number) : Observable<string> {
   return this.http.delete<string>( this.mealUrl + id ,this.headers);
  }
}
