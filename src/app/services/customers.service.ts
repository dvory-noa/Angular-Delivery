import { Injectable } from '@angular/core';
// import {customer} from '../models/d/d.module'
import { Area, customer, deliveryman } from '../models/classes';
@Injectable({
    providedIn: 'root'
})
export class CustomersService {
    area: Area[] = [{ id: 1, name: "צפון" }, { id: 2, name: "דרום" }, { id: 3, name: "מזרח" }, { id: 4, name: "מרכז" },{ id: 5, name: "מערב" }]
    customers: customer[] =
        [{ id: 101, password: "165413", firstName: "ruvi", lastName: "cohen", phone: "052332554", area_id: 2 },
        { id: 102, password: "165413", firstName: "ruvi", lastName: "cohen", phone: "052332554", area_id: 2 },
        { id: 103, password: "165413", firstName: "ruvi", lastName: "cohen", phone: "052332554", area_id: 1 },
        { id: 104, password: "165413", firstName: "ruvi", lastName: "cohen", phone: "052332554", area_id: 1 }]
    currentCustomer!: customer


    constructor() { }

    checkIfIdExist(id: number) {
        for (let index = 0; index < this.customers.length; index++) {
            if (this.customers[index].id == id) {
                this.currentCustomer = this.customers[index]
                return true
            }
        }
       
        return false;
    }
    checkcustomersDetails(password: string) {
        if (this.currentCustomer.password == password)
            return true
        return false
    }



    AddANewCustomer() {
        this.customers.push(this.currentCustomer)
    }
}






