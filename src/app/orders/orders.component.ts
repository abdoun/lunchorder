import { Component, OnInit } from '@angular/core';
import { Meal } from '../meal';
import { Person } from '../person';
import { Order } from '../order';
import { ActivatedRoute } from '@angular/router';
import { FormGroup, FormControl } from '@angular/forms';
import { OrderService } from '../order.service';
import { PersonService } from '../person.service';
import { MealService } from '../meal.service';
import { Observable } from 'rxjs';

declare var $: any;

@Component({
  selector: 'app-orders',
  templateUrl: './orders.component.html',
  styleUrls: ['./orders.component.css']
})
export class OrdersComponent implements OnInit {  

  personid: number = 0;
  meals : Meal[];
  persons: Person[];
  order: Order;
  orders : Order[] =[];
  count : number;
  todayorderCount: number = 0;
  mealSizes: string[] = ['small','big','family'];
  paidMethodes: string[] = ['cash','paypal']
  msg: string = '';
  editOrderForm = new FormGroup({
    date: new FormControl(new Date().toISOString().split('T')[0]),
    person: new FormControl(1),
    meal: new FormControl(1),
    mealsize: new FormControl(''),
    mealprice: new FormControl(''),
    mealdressing: new FormControl(''),
    paidmethod: new FormControl('')
  });
  constructor(private orderService: OrderService, private mealService: MealService, private personService: PersonService, private route: ActivatedRoute) { 
    
  }

  getOrders(): void {
    this.orderService.getOrders().subscribe(orders => {this.getOrdersByPerson(orders), this.count = this.orders.length});
  }

  getOrdersByPerson(orders: Order[]): void {
    
    if (this.personid > 0) {
      this.orders = [];
      for(let order of orders) {
        if(order.person == this.personid) {
          this.orders.push(order);
        }
      }
      
    } else {
      this.orders = orders;
    }
    this.getTodayOrdersCount(this.orders);
  }

  getTodayOrders(): void {
    let today = new Date(new Date().toDateString());
    let orders = this.orders;
    this.orders = [];
    for(let order of orders) {
      let date = new Date(new Date(order.date).toDateString());
      if(date > today || date < today) {
        //orders.splice(orders.indexOf(order), 1);
        //console.log(orders.indexOf(order));
      } else {
        //console.log('today: ' + orders.indexOf(order));
        //console.log(order.date);
        this.orders.push(order);
      }
    }
    this.todayorderCount = this.orders.length;
  }

  getTodayOrdersCount(orders: Order[]): void {
    let today = new Date(new Date().toDateString());
    this.todayorderCount = this.orders.length;
    for(let order of orders) {
      let date = new Date(new Date(order.date).toDateString());
      if(date > today || date < today) {
       this.todayorderCount -= 1; 
      }
    }

  }

  getPersonById(id: number): string {
    for(let person of this.persons) {
      if(person.personid == id) return person.name;
    }
  }

  getMealById(id: number): string {
    for(let meal of this.meals) {
      if(meal.mealid == id) return meal.name;
    }
  }

  addOrder() {
    $('#loading').html('<div class="text-center"><div class="spinner-border" role="status"><span class="sr-only">Loading...</span></div></div>');
    this.msg = '';
    this.order = null;
    this.editOrderForm.setValue({date: new Date().toISOString().split('T')[0],
      person: '1',
      meal: '1',
      mealsize: '',
      mealprice: '',
      mealdressing: '',
      paidmethod: ''
    });
    $('#loading').html('');
  }

  async editOrder(id:number) {
    $('#loading').html('<div class="text-center"><div class="spinner-border" role="status"><span class="sr-only">Loading...</span></div></div>');
    this.msg = '';
    this.editOrderForm.setValue({date: new Date().toISOString().split('T')[0],
      person: '1',
      meal: '1',
      mealsize: '',
      mealprice: '',
      mealdressing: '',
      paidmethod: ''
    });
    this.orderService.showOrder(id).subscribe(order => this.order = order);
    await this.delay(1000);
    $('#loading').html('');
    this.editOrderForm.setValue({date: this.order.date,
      person: this.order.person,
      meal: this.order.meal,
      mealsize: this.order.mealsize,
      mealprice: this.order.mealprice,
      mealdressing: this.order.mealdressing,
      paidmethod: this.order.paidmethod
      });
  }

  async onSubmit() {
    this.msg = '';
    if(this.editOrderForm.valid) {
     $('#loading').html('<div class="text-center"><div class="spinner-border" role="status"><span class="sr-only">Loading...</span></div></div>');
     let orderId = 0;
     if(this.order !== null) {
       //console.log(this.editMealForm.value.name);
       this.orderService.updateOrder(this.order.orderid,
            this.editOrderForm.value.date,
            this.editOrderForm.value.person,
            this.editOrderForm.value.meal,
            this.editOrderForm.value.mealsize,
            this.editOrderForm.value.mealprice,
            this.editOrderForm.value.mealdressing,
            this.editOrderForm.value.paidmethod)
       .subscribe(data => orderId = data)
     } else {
       //console.log(this.editMealForm.value.name);
       this.orderService.addOrder(this.editOrderForm.value.date,
            this.editOrderForm.value.person,
            this.editOrderForm.value.meal,
            this.editOrderForm.value.mealsize,
            this.editOrderForm.value.mealprice,
            this.editOrderForm.value.mealdressing,
            this.editOrderForm.value.paidmethod)
       .subscribe(data => orderId = data);
     }
     await this.delay(1000);
     $('#loading').html('');
     if(orderId > 0) {
       this.msg = 'it is updated';
     } else {
       this.msg = 'sorry, the update was not successful!';
     }
    }
    
 }

 async deleteOrder(id: number) {
  $('#deleteButton-' + id).html('<div class="text-center"><div class="spinner-border" role="status"><span class="sr-only">Loading...</span></div></div>');
    if(confirm("Are you sure to delete ")) {
    this.orderService.deleteOrder(id).subscribe(result => this.msg = result);
    await this.delay(1000);
  }
  $('#loading-' + id).html('');
  location.reload();
}

  ngOnInit(): void {
    this.personid = parseInt(this.route.snapshot.paramMap.get('personid'));
    this.getMeals();
    this.getPersons();
    this.getOrders();
    
  }

  getMeals(): void {
    this.mealService.getMeals().subscribe(meals => this.meals = meals);
  }

  getPersons(): void {
    this.personService.getPersons().subscribe(persons => this.persons = persons);
  }

  refresh(): void {
    location.reload();
  }

  private delay(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

}
