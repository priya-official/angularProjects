import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RecipeService } from '../../recipe-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-recipe-detail',
  standalone: false,
  templateUrl: './recipe-detail.html',
  styleUrl: './recipe-detail.css',
})
export class RecipeDetail {

  constructor(private recipeService: RecipeService, private router: Router) {}

  @Input() recipeSelected: { name: string, description: string , ingredients: { name: string; amount: string }[] } | null = null;

  @Output() editRecipe = new EventEmitter<any>();
  @Output() deleteRecipe = new EventEmitter<any>();

   onEdit() {
    this.editRecipe.emit(this.recipeSelected);
  }
  onDelete() {
    console.log("delete clicked", this.recipeSelected);

  // if (this.recipeSelected) {
  //   this.deleteRecipe.emit({ ...this.recipeSelected }); // 🔥 send copy
  // }
    this.deleteRecipe.emit(this.recipeSelected);
  }

  onShoppingList() {
    console.log("shopping list clicked", this.recipeSelected);

   this.recipeSelected?.ingredients.forEach(ing => {
    this.recipeService.addIngredientToShoppingList(ing);
    console.log("Ingredient sent to shopping list:", ing); 
   });

   this.router.navigate(['/shopping-list']); 

  }

  onAction(event: any) {
  if (event.target.value === 'edit') {
    this.onEdit();
  }
  else if (event.target.value === 'delete') {
     this.onDelete();
  }
  else if (event.target.value === 'shopping') { 
    this.onShoppingList();
  }
  else {
    console.log("Unknown action:", event.target.value);
  }
}


}
