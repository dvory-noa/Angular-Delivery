import { Injectable } from '@angular/core';
import { OrderType } from '../models/classes';

@Injectable({
  providedIn: 'root'
})
export class OrderTypeService {
orderTypes:OrderType[]=
[{id:854,car:"Truck"},
{id:855,car:"Bicycle"},
{id:856,car:"Motorcycle"},
{id:857,car:"Bicycle"}];

  constructor() { }
}
