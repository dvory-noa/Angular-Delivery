import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CustomersService } from '../../services/customers.service';
import { DeliverymanService } from '../../services/deliveryman.service';
import { FormsModule } from '@angular/forms';
import { PacketsService } from '../../services/packets.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  id!: number|null
  password!: string
  constructor(private router: Router, private route: ActivatedRoute, public customer: CustomersService, public deliver: DeliverymanService, public order: PacketsService) {
    if(customer.currentCustomer&&this.customer.currentCustomer.id!=null ) 
    this.id = customer.currentCustomer.id 
       else 
       this.id = deliver.currentDeliver.id
console.log(deliver.currentDeliver);


  }

  onSubmitLogin() {
    if (this.customer.currentCustomer&&this.customer.currentCustomer.password!="") {
      if (this.customer.checkcustomersDetails(this.password)) {
        this.order.OrdersOfCustomer(this.id)
        this.router.navigate(['/user'], { relativeTo: this.route })
      }
      else {
        alert('the password isn"t ok')
        this.password = ''
      }
    }
    else {
      
     if(this.deliver.checkDeliveryMenDetails(this.password))
    {
       this.order.OrdersOfDeliver(this.id)
        this.router.navigate(['/user'], { relativeTo: this.route })
      }
      else {
        alert('the password isn"t ok')
        this.password = ''
      }
    }
  }
}