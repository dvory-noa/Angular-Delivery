export class Area {
    id!: number
    name!: string
}

export class Order {
    id!: number|null;
    customer_id!: number|null
    deliver_id!: number|null
    date_order!: Date
    date_done!: Date|null
    isDone!: boolean
    area_id!:number|null
}

export class deliveryman {
    id!:null| number;
    firstName!: string
    lastName!: string
    phone!: string
    password!: string
    area_id!: number|null
    id_orderType!:number|null
}

export class customer {
    id!:null| number;
    firstName!: string
    lastName!: string
    phone!: string
    password!: string
    area_id!:null| number
}
export class OrderType{
    id!:number
    car!:string
}
