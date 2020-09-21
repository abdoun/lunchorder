import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Order } from './order';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  constructor(private http: HttpClient) {   }

  ordersUrl = environment.apiUrl + '/orders';
  orderUrl = environment.apiUrl + '/order/';
  newOrderUrl = environment.apiUrl + '/neworder';
  headers = {headers: new HttpHeaders({ Authorization: 'Basic ' + btoa(environment.AuthorizationUsername + ':' + environment.AuthorizationPassword) })};

  getOrders(): Observable<Order[]> {
    return this.http.get<Order[]>(this.ordersUrl, this.headers); 
  }

  showOrder(id: number): Observable<Order> {
   
    return this.http.get<Order>(this.orderUrl + id, this.headers); 
  }

  updateOrder(id: number, date: Date, person: number, meal: number, mealsize: number, mealprice: number, mealdressing: string, paidmethod: number) {
   return this.http.put<number>(this.orderUrl + id,
      {
        'Date': date,
        'Person': person,
        'Meal': meal,
        'MealSize': mealsize,
        'MealPrice': mealprice,
        'MealDressing': mealdressing,
        'PaidMethod': paidmethod
      },
      this.headers
    );
  }

  addOrder(date: Date, person: number, meal: number, mealsize: number, mealprice: number, mealdressing: string, paidmethod: number) {
    return this.http.post<number>(this.newOrderUrl,{
      'Date': date,
      'Person': person,
      'Meal': meal,
      'MealSize': mealsize,
      'MealPrice': mealprice,
      'MealDressing': mealdressing,
      'PaidMethod': paidmethod
          },
          this.headers
    );
  }

  deleteOrder(id: number) : Observable<string> {
   return this.http.delete<string>( this.orderUrl + id ,this.headers);
  }

}
