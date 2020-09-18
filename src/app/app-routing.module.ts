import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { MealsComponent } from './meals/meals.component';
import { PersonsComponent } from './persons/persons.component';
import { OrdersComponent } from './orders/orders.component';

const routes: Routes = [
  {path: '', component: DashboardComponent},
  {path: 'meals', component: MealsComponent},
  {path: 'persons', component: PersonsComponent},
  {path: 'orders', component: OrdersComponent},
  {path: 'orders/:personid', component: OrdersComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
