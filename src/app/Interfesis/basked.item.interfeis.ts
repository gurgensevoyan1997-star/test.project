
import { ProductInterfeis } from "./Product.interfeis";


export interface BasketItemInterface {
    product: ProductInterfeis,
    count: number
    totalPrice?:number
    realPrice?:number
    
}