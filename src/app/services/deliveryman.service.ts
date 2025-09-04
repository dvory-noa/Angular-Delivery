import { Injectable } from '@angular/core';
import { deliveryman } from '../models/classes';

@Injectable({
  providedIn: 'root'
})
export class DeliverymanService {
  deliverymen: deliveryman[] = 
  [{ id: 212, password: "123456", firstName: "ruvi", lastName: "cohen", phone: "052688", area_id: 1, id_orderType: 854 },
  { id: 213, password: "234567", firstName: "ruvi", lastName: "cohen", phone: "052332554", area_id: 2, id_orderType: 855 },
  { id: 214, password: "345678", firstName: "ruvi", lastName: "cohen", phone: "05154854121", area_id: 2, id_orderType: 854 }]
  currentDeliver!: deliveryman

  constructor() { }


  checkIfIdExist(id: number) {
    for (let index = 0; index < this.deliverymen.length; index++) {
      if (this.deliverymen[index].id == id) {
        this.currentDeliver = this.deliverymen[index]
        return true
      }
    }
    return false
  }


  checkDeliveryMenDetails(password: string) {
    if (this.currentDeliver.password == password)
      return true
    return false
  }




  checkAvailableDeliver(area_id: number | null, id_orderType: number | null) {
    for (let value of this.deliverymen) {
      if (value.area_id == area_id && value.id_orderType == id_orderType)
        return value.id
    }
    return null
  }
}
