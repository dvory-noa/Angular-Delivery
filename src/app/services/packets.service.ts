import { Injectable } from '@angular/core';
import { Order } from '../models/classes';

@Injectable({
  providedIn: 'root'
})
export class PacketsService {

  orders: Order[] =[
  { id: 122, deliver_id: 214, customer_id: 102, date_order: new Date(), date_done:null, isDone: false, area_id: 1 },
  { id: 123, deliver_id: 213, customer_id: 101, date_order: new Date(1,2,2003), date_done: new Date(1,2,2003), isDone: true, area_id: 3 },
  { id: 124, deliver_id: 212, customer_id: 101, date_order: new Date(11,4,2025), date_done:null, isDone: false, area_id: 1 },
  { id: 125, deliver_id: 212, customer_id: 102, date_order: new Date(13,2,24), date_done: null, isDone: false, area_id: 1 },
  { id: 126, deliver_id: 212, customer_id: 103, date_order: new Date(31,2,21), date_done: new Date(13,2,24), isDone: false, area_id: 1 },
  { id: 127, deliver_id: 214, customer_id: 104, date_order: new Date(), date_done: null, isDone: false, area_id: 1 },
  { id: 128, deliver_id: 213, customer_id: 103, date_order: new Date(), date_done: new Date(), isDone: true, area_id: 2}]
  currentOrders: Order[] = []
  constructor() { }

  OrdersOfCustomer(id: number|null) {
    this.currentOrders = []
    for (let x of this.orders) {
      if (x.customer_id == id)
        this.currentOrders.push(x)
    }
  }
  OrdersOfDeliver(id: number|null) {
    this.currentOrders = []
    for (let x of this.orders) {
      if (x.deliver_id == id)
        this.currentOrders.push(x)
    }
  }
  AddANewOrder(order: Order) {
    this.orders.push(order)
    this.currentOrders.push(order)
    console.log(this.orders);
    console.log(this.currentOrders);

  }

  changeToDone(id: number) {
    for (let index = 0; index < this.orders.length; index++) {
      if (this.orders[index].id == id) {
        this.orders[index].isDone = true
        this.orders[index].date_done = new Date()
        break;
      }

    }
  }
}
