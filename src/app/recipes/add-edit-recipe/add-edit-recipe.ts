import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';


@Component({
  selector: 'app-add-edit-recipe',
  standalone: false,
  templateUrl: './add-edit-recipe.html',
  styleUrl: './add-edit-recipe.css',
})
export class AddEditRecipe implements OnChanges {

@Output() recipeAdded = new EventEmitter<any>();
@Input() recipe: any;


  
 isClicked = false; 
 name: string = '';
 description: string = '';
ingredients: { name: string; amount: string }[] = [];

  ngOnChanges(changes: SimpleChanges) {
    if (changes['recipe']) {
      if (this.recipe) {
        // EDIT MODE
        this.name = this.recipe.name;
        this.description = this.recipe.description;
        this.ingredients = [...this.recipe.ingredients];
      } else {
        // NEW MODE (RESET FORM)
        this.name = '';
        this.description = '';
        this.ingredients = [];
      }
    }
  }
addIngredient() {
  this.ingredients.push({ name: '', amount: '' });
}

onSubmit(form: any) {
  const recipeData = {
    name: this.name,
    description: this.description,
    ingredients: this.ingredients
  };
  console.log("hi", recipeData);

  //  this.ingredients = [];
  this.recipeAdded.emit(recipeData);

}
removeIngredient(i : number) {
  this.ingredients.splice(i, 1);
}
}
