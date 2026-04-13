import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class RecipeService {
  
  carts: { name: string; amount: string }[] = [];

  addIngredientToShoppingList(ing: any) {
    console.log("Ingredient added to shopping list:", ing);
    this.carts.push(ing);
  }

  getShoppingList() {
    return this.carts;
  }
}
