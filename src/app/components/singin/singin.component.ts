import { Component } from '@angular/core';
import { CustomersService } from '../../services/customers.service';
import { customer } from '../../models/classes';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { DeliverymanService } from '../../services/deliveryman.service';
import { CommonModule } from '@angular/common';
import { PacketsService } from '../../services/packets.service';
// import { log } from 'node:console';

@Component({
  selector: 'app-singin',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './singin.component.html',
  styleUrl: './singin.component.css'
})

export class SinginComponent {
newCustomer:customer={id:null,firstName:"",lastName:"",phone:"",password:"",area_id:NaN}
constructor(private router:Router,private route:ActivatedRoute,public customer: CustomersService,public deliver: DeliverymanService,public orders:PacketsService){
console.log(customer.currentCustomer);
if(customer.currentCustomer&&customer.currentCustomer.id!=null)
this.newCustomer.id=customer.currentCustomer.id
console.log(this.newCustomer.id);

}


onSubmitRegister() {
  if (this.newCustomer.firstName && this.newCustomer.id && this.newCustomer.password) {
    console.log('Registration submitted:', this.newCustomer);
  }
  this.customer.currentCustomer=this.newCustomer
  console.log(this.newCustomer);
  
 this.customer.AddANewCustomer()
 console.log(this.customer.customers);
this.orders.currentOrders=[]
 this.router.navigate(['/user'],{ relativeTo: this.route })

}
}

