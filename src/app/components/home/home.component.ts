import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CustomersService } from '../../services/customers.service';
import { deliveryman } from '../../models/classes';
import { ActivatedRoute, Router } from '@angular/router';
import { DeliverymanService } from '../../services/deliveryman.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ReactiveFormsModule,FormsModule,],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  id!:number;
  user!:any
  isExsist!:number
  constructor(private router:Router,private route:ActivatedRoute,public customer: CustomersService,public deliver: DeliverymanService){
    if(customer.currentCustomer!=null)
    customer.currentCustomer=
    { id:null , password: "", firstName: "", lastName: "", phone: "", area_id: null }
    if(deliver.currentDeliver!=null)
    deliver.currentDeliver=
    { id: null,password:"", firstName:"",lastName:"", phone:"",area_id:null,id_orderType:null}
    
  }
  // NewCustomer:string="guess"
  
  checkTheId(){
       if(this.id){   
        console.log(this.id);

            if(this.customer.checkIfIdExist(this.id)){          
        
              this.router.navigate([`/login`],{ relativeTo: this.route})
            }

            else{
                 if( this. customer.currentCustomer)
                      this. customer.currentCustomer=
                     { id:null , password: "", firstName: "", lastName: "", phone: "", area_id: null }
                       console.log(this.customer.currentCustomer);
              
                 if(this.deliver.checkIfIdExist(this.id))
                 {          
                console.log(this.deliver.currentDeliver);               
                this.router.navigate([`/login`],{ relativeTo: this.route})
                 }

                 else{
                 this. customer.currentCustomer=
               { id:this.id , password: "", firstName: "", lastName: "", phone: "", area_id: null }
                //this.customer.currentCustomer.id=this.id
                this.router.navigate(['/singin'],{ relativeTo: this.route})
                }
              }     
         }
       }
    
      
      }

  
  // formData:FromGroup=new fromGroup({})
  // constructor(){}
  // ngOnInit():void{
  //   this.formData=new FromGroup({
  //     id:new fromControl("",[Validators.required,Validators.email]),
  //     password:new fromControl("",[Validators.required,Validators.minLength(6),Validators.maxLength(8)])
  //   });
  // }
  // id!:number;
  // password!:string;
// chekFormValid(){
  // if(this.formData.valid){
    //  
  // }
  // else {
  //   alert("the detail you insert isnt valid, please try again");
  // }
// }

// }
// }


