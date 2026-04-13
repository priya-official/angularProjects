import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { RecipeService } from '../recipe-service';

@Component({
  selector: 'app-shopping-list',
  standalone: false,
  templateUrl: './shopping-list.html',
  styleUrl: './shopping-list.css',
})
export class ShoppingList {
  constructor(private recipeService: RecipeService) {}

  updateFlag: boolean = false;
  editIndex: number | null = null;
  shoppingList: { name: string; amount: string }[] = [];

  shoppingForm = new FormGroup({
    name: new FormControl('', Validators.required),
    amount: new FormControl('', Validators.required),
  });

  ngOnInit() {
    this.getShoppingList();
  }
  getShoppingList() {
    this.shoppingList = this.recipeService.getShoppingList();
  }

  addToCart() {
    if (this.shoppingForm.valid) {
      const newName = this.shoppingForm.value.name!.trim().toLowerCase();
      const newAmount = this.shoppingForm.value.amount!.trim();

      // ✅ Check duplicate (ignore case)
      const duplicateIndex = this.shoppingList.findIndex(
        (item) => item.name.toLowerCase() === newName,
      );

      if (this.updateFlag && this.editIndex !== null) {
        if (duplicateIndex > -1) {
          // 🚫 Duplicate found
          alert('Item already exists in shopping list!');
          return;
        }
        // UPDATE MODE
        else {
          this.shoppingList[this.editIndex].name = newName;
          this.shoppingList[this.editIndex].amount = newAmount;
        }
      } else {
        if (duplicateIndex > -1) {
          if (
            this.shoppingList[duplicateIndex].amount !== newAmount &&
            this.shoppingList[duplicateIndex].name.toLowerCase() === newName
          ) {
            const confirmUpdate = confirm('Item already exists. Do you want to update the amount?');

            if (confirmUpdate) {
              const existingAmount = Number(this.shoppingList[duplicateIndex].amount);
              const newAmt = Number(newAmount);

              this.shoppingList[duplicateIndex].amount = (existingAmount + newAmt).toString();
            }

            this.shoppingForm.reset();
            return;
          } else {
            alert('Item already exists in shopping list!');
            this.shoppingForm.reset();
            return;
          }
        }

        // ✅ Add new item
        this.shoppingList.push({
          name: newName,
          amount: newAmount,
        });
      }

      this.shoppingForm.reset();
      this.editIndex = null;
      this.updateFlag = false;
    }
  }

  resetData() {
    this.shoppingForm.reset();
  }

  editCart(position: any) {
    this.updateFlag = true;
    this.editIndex = position;
    console.log(position);
    const item = this.shoppingList[position];
    this.shoppingForm.patchValue({
      name: item.name,
      amount: item.amount,
    });
  }
  deleteCart() {
    if (this.editIndex != null) {
      this.shoppingList.splice(this.editIndex, 1);

      this.shoppingForm.reset();
      this.editIndex = null;
      this.updateFlag = false;
    }
  }
}
