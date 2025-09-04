import { Component } from '@angular/core';
import { CustomersService } from '../../services/customers.service';
import { FormsModule } from '@angular/forms';
import { CommonModule, NgFor } from '@angular/common';
import { DeliverymanService } from '../../services/deliveryman.service';
import { PacketsService } from '../../services/packets.service';
import { Order, customer } from '../../models/classes';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-customers',
  standalone: true,
  imports: [FormsModule, CommonModule, NgFor, RouterLink, RouterOutlet],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css'
})
export class UsersComponent {
  id!: number

  currentUser!: string

  constructor(public customer: CustomersService, public deliver: DeliverymanService, public orders: PacketsService) {
    if (customer.currentCustomer&&customer.currentCustomer.firstName!="") {
      this.currentUser = "customer_id"
    }
    else {
      this.currentUser = "deliver_id"
    }
  }
  isShipped(id:null| number) {
    if(id!=null)
    this.orders.changeToDone(id)
  }
  phoneOfDeliver(i: number) {
  
    for (let index = 0; index < this.deliver.deliverymen.length; index++) {    
      if (this.deliver.deliverymen[index].id == this.orders.currentOrders[i].deliver_id)
        return this.deliver.deliverymen[index].phone
    }
    return ""
  }

  phoneOfCustomer(i:number){
    for (let index = 0; index < this.customer.customers.length; index++) {
      if (this.customer.customers[index].id == this.orders.currentOrders[i].customer_id)
        return this.customer.customers[index].phone
    }
    return "";
  
  }
  nameOfArea(i: number) {
    for (let index = 0; index < this.customer.area.length; index++) {
      if (this.customer.area[index].id == this.orders.currentOrders[i].area_id)
        return this.customer.area[index].name
    }
    return "";
  }
}


