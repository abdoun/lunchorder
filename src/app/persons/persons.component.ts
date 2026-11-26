import { Component, OnInit } from '@angular/core';
import { Person } from '../person';
import { Router } from '@angular/router';
import { FormGroup, FormControl } from '@angular/forms';
import { PersonService } from '../person.service';
import { OrderService } from '../order.service';
import { Order } from '../order';
import { environment } from 'src/environments/environment';
import { AuthService } from '../auth.service';

declare var $: any;

@Component({
  selector: 'app-persons',
  templateUrl: './persons.component.html',
  styleUrls: ['./persons.component.css']
})
export class PersonsComponent implements OnInit {
  
  person : Person;
  persons : Person[];
  ordersCount: number[] = [];
  msg: string = '';
  currentUsername: string = null;
  isAdmin = false;
  editPersonForm = new FormGroup({
    name: new FormControl(''),
    username: new FormControl(''),
    password: new FormControl('')
  });

  constructor(private personsService: PersonService, private router: Router, private orderService: OrderService, private auth: AuthService) { }

  canManage(person: Person): boolean {
    return this.isAdmin || person.username === this.currentUsername;
  }

  getPersons(): void {
    this.personsService.getPersons().subscribe(persons => {this.persons = persons, this.getPersonsOrderCount(persons)});
    
  }

  getPersonsOrderCount(persons: Person[]): void {
    this.orderService.getOrders().subscribe(orders => this.mountOrdersCount(orders,persons));
    
  }
  mountOrdersCount(orders: Order[],persons: Person[]): void {
    for(let person of persons) {    
      this.ordersCount[person.personid] = 0;
      for(let order of orders) {
        if(order.person == person.personid) {
          this.ordersCount[person.personid] += 1 ;
        }
      }
    }
  }

  async editPerson(id:number) {
    $('#loading').html('<div class="text-center"><div class="spinner-border" role="status"><span class="sr-only">Loading...</span></div></div>');
    this.msg = '';
    this.editPersonForm.setValue({name: '', username: '', password: ''});
    this.personsService.showPerson(id).subscribe(person => this.person = person);
    await this.delay(1000);
    $('#loading').html('');
    
    this.editPersonForm.setValue({name: this.person.name, username: this.person.name, password: ''});
  }

  addPerson() {
    if (!this.isAdmin) { return; }
    $('#loading').html('<div class="text-center"><div class="spinner-border" role="status"><span class="sr-only">Loading...</span></div></div>');
    this.msg = '';
    this.person = null;
    this.editPersonForm.setValue({name: '', username: '', password: ''});
    $('#loading').html('');
  }

  async deletePerson(id: number) {
    $('#deleteButton-' + id).html('<div class="text-center"><div class="spinner-border" role="status"><span class="sr-only">Loading...</span></div></div>');
      if(confirm("Are you sure to delete ")) {
      this.personsService.deletePerson(id).subscribe(result => this.msg = result);
      await this.delay(1000);
    }
    $('#loading-' + id).html('');
    location.reload();
  }

  async onSubmit() {
     this.msg = '';
     if(this.editPersonForm.valid) {
      $('#loading').html('<div class="text-center"><div class="spinner-border" role="status"><span class="sr-only">Loading...</span></div></div>');
      let personId = 0;
      if(this.person !== null) {
        this.personsService.updatePerson(this.person.personid,this.editPersonForm.value.name,this.editPersonForm.value.username,this.editPersonForm.value.password).subscribe(data => personId = data);
      } else {
        this.personsService.addPerson(this.editPersonForm.value.name, this.editPersonForm.value.username, this.editPersonForm.value.password).subscribe(data => personId = data);
      }
      await this.delay(1000);
      $('#loading').html('');
      if(personId > 0) {
        this.msg = 'it is updated';
      } else {
        this.msg = 'sorry, the update was not successful!';
      }
     }
     
  }

  ngOnInit(): void {
    this.currentUsername = this.auth.getUsername();
    this.isAdmin = this.auth.isAdmin();
    this.getPersons();
  }

  refresh(): void {
    location.reload();
  }

  private delay(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

}
