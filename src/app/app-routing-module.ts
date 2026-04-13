import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Recipes } from './recipes/recipes';
import { ShoppingList } from './shopping-list/shopping-list';
import { AddEditRecipe } from './recipes/add-edit-recipe/add-edit-recipe';

const routes: Routes = [
   { path: '', redirectTo: '/recipes', pathMatch: 'full' },
  {
    path: 'recipes' , component: Recipes
  },
  {
    path: 'shopping-list' , component: ShoppingList
  },
  {
    path: 'add-edit-recipe' , component: AddEditRecipe
  }
 
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
