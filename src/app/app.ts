import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
title = 'Fg_act_2_Monje_Information';

new_order_name: string = "";
number_of_orders: number = 0;
order_ingredients: string = "";

update(newNew_order_name: string, newNumber_of_orders: string, newOrder_ingredients: string){
  this.new_order_name = newNew_order_name;
  this.number_of_orders = Number(newNumber_of_orders);
  this.order_ingredients = newOrder_ingredients;
}
}
