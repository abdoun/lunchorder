import { Component, OnInit } from '@angular/core';
import { Meal } from '../meal';
import { Router } from '@angular/router';
import { FormGroup, FormControl } from '@angular/forms';
import { MealService } from '../meal.service';

declare var $: any;

@Component({
  selector: 'app-meals',
  templateUrl: './meals.component.html',
  styleUrls: ['./meals.component.css']
})
export class MealsComponent implements OnInit {

  meal : Meal;
  meals : Meal[];
  msg: string = '';
  editMealForm = new FormGroup({
    mealNo: new FormControl(''),
    name: new FormControl(''),
    price: new FormControl('')
  });

  constructor(private mealsService: MealService, private router: Router) { }

  getMeals(): void {
    this.mealsService.getMeals().subscribe(meals => this.meals = meals);
  }

  async editMeal(id:number) {
    $('#loading').html('<div class="text-center"><div class="spinner-border" role="status"><span class="sr-only">Loading...</span></div></div>');
    this.msg = '';
    //this.meal = null;
    this.editMealForm.setValue({mealNo: '', name: '', price: ''});
    this.mealsService.showMeal(id).subscribe(meal => this.meal = meal);
    await this.delay(1000);
    $('#loading').html('');
    //console.log('meal name:' + this.meal.name);
    this.editMealForm.setValue({mealNo: this.meal.mealNo, name: this.meal.name, price: this.meal.price});
    //console.log(this.editMealForm.value.name);
  }

  addMeal() {
    $('#loading').html('<div class="text-center"><div class="spinner-border" role="status"><span class="sr-only">Loading...</span></div></div>');
    this.msg = '';
    this.meal = null;
    this.editMealForm.setValue({mealNo: '', name: '', price: ''});
    $('#loading').html('');
  }

  async deleteMeal(id: number) {
    $('#deleteButton-' + id).html('<div class="text-center"><div class="spinner-border" role="status"><span class="sr-only">Loading...</span></div></div>');
      if(confirm("Are you sure to delete ")) {
      this.mealsService.deleteMeal(id).subscribe(result => this.msg = result);
      await this.delay(1000);
    }
    $('#loading-' + id).html('');
    location.reload();
  }

  async onSubmit() {
     this.msg = '';
     if(this.editMealForm.valid) {
      $('#loading').html('<div class="text-center"><div class="spinner-border" role="status"><span class="sr-only">Loading...</span></div></div>');
      let mealId = 0;
      if(this.meal !== null) {
        //console.log(this.editMealForm.value.name);
        this.mealsService.updateMeal(this.meal.mealid,this.editMealForm.value.mealNo,this.editMealForm.value.name,this.editMealForm.value.price).subscribe(data => mealId = data)
      } else {
        //console.log(this.editMealForm.value.name);
        this.mealsService.addMeal(this.editMealForm.value.mealNo, this.editMealForm.value.name, this.editMealForm.value.price).subscribe(data => mealId = data);
      }
      await this.delay(1000);
      $('#loading').html('');
      if(mealId > 0) {
        this.msg = 'it is updated';
      } else {
        this.msg = 'sorry, the update was not successful!';
      }
     }
     
  }

  ngOnInit(): void {
    this.getMeals();
  }

  refresh(): void {
    location.reload();
  }

  private delay(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

}
