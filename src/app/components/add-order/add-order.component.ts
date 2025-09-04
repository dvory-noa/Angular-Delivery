import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CustomersService } from '../../services/customers.service';
import { DeliverymanService } from '../../services/deliveryman.service';
import { PacketsService } from '../../services/packets.service';
import { Order } from '../../models/classes';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { OrderTypeService } from '../../services/order-type.service';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-add-order',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './add-order.component.html',
  styleUrl: './add-order.component.css'
})
export class AddOrderComponent {
  newOrder:Order={id:null,deliver_id:null,customer_id:null,date_done:null,date_order:new Date(),isDone:false,area_id:null}
  id_orderType!:number|null
  constructor(private router: Router, private route: ActivatedRoute, public customer: CustomersService,
    public deliver: DeliverymanService, public orders: PacketsService,public types:OrderTypeService) {  
  }
  addNewOrder(){
   this.newOrder.area_id=this.customer.currentCustomer.area_id
  this.newOrder.customer_id=this.customer.currentCustomer.id

    this.newOrder.deliver_id=this.deliver.checkAvailableDeliver(this.newOrder.area_id,this.id_orderType)
    if(this.newOrder.deliver_id == null){
      console.log(this.id_orderType);
      console.log(this.newOrder.area_id);     
      
      Swal.fire({
         icon: 'error',
        //  title: 'Oops...',
         text: "There isn't an available delivery person",
         confirmButtonText: 'OK',
         confirmButtonColor: '#3085d6',
      });
   
      this.router.navigate([`/user`], { relativeTo: this.route });
   }
    else{
      Swal.fire({
        icon: 'success',
        text: "The order addad successfully",
        confirmButtonText: 'Great!',
        confirmButtonColor: '#3085d6',
      });

   this.newOrder.id=this.orders.orders[this.orders.orders.length-1].id
   if(this.newOrder.id!=null)
   this.newOrder.id++
   this.newOrder.date_order=new Date()
   console.log(this.newOrder);
   this.orders.AddANewOrder(this.newOrder)
   this.router.navigate([`/user`],{ relativeTo: this.route})
    }
  } 

}
