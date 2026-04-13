import { Component, Output, EventEmitter } from '@angular/core';
import { Router } from '@angular/router';


@Component({
  selector: 'app-recipes',
  standalone: false,
  templateUrl: './recipes.html',
  styleUrl: './recipes.css',
})
export class Recipes {

  constructor(private router: Router) {}

  isAddEdit: boolean = false;
  editingRecipe: any = null;

 recipes = [
  {
    name: 'Big Fat Burger',
    description: 'What else you need to say?',
    ingredients: [
      { name: 'Bun', amount: '2' },
      { name: 'Patty', amount: '1' }
    ]
  },
  {
    name: 'Tasty Pizza',
    description: 'A super-tasty Pizza- just awesome!',
    ingredients: [
      { name: 'Cheese', amount: '200g' },
      { name: 'Dough', amount: '1 base' }
    ]
  },
  {
    name: 'Tasty Momos',
    description: 'A super-tasty Momos- just awesome!',
    ingredients: [
      { name: 'Flour', amount: '250g' },
      { name: 'Veg filling', amount: '150g' }
    ]
  }
];

 selectedRecipe: { name: string, description: string , ingredients: { name: string; amount: string }[] } | null = null;

  onItemClick(item: { name: string, description: string , ingredients: { name: string; amount: string }[] }) {
    this.isAddEdit = false;
    console.log('Item clicked:', item);
    this.selectedRecipe = item;
}

onRecipeAdded(recipeData: any) {
  if (this.editingRecipe) {
    // UPDATE existing recipe
    const index = this.recipes.indexOf(this.editingRecipe);
    this.recipes[index] = recipeData;
  } else {
    // ADD new recipe
    this.recipes.push(recipeData);
  }

  this.selectedRecipe = recipeData;
  this.isAddEdit = false;
  this.editingRecipe = null;
}

onNewRecipe(){
  console.log("new recipe clicked");
  this.isAddEdit = true;
  this.editingRecipe = null;


  // this.router.navigate(['/add-edit-recipe']);
}

onEditRecipe(recipe: { name: string, description: string , ingredients: { name: string; amount: string }[] }) {
  this.isAddEdit = true;
 this.editingRecipe = recipe;
}
onDeleteRecipe(recipe: { name: string, description: string , ingredients: { name: string; amount: string }[] }) {
  console.log("delete recipe clicked", recipe);
  const index = this.recipes.indexOf(recipe);
  if (index > -1) {
    this.recipes.splice(index, 1);
    this.selectedRecipe = null;
  }

}
}
