
export interface ProductInterfeis {
    id:number
    thumbnail: string
    title: string
    price: number
    discountPercentage: number
    rating:number
    images:Array<string>
}

export interface ProductListInterfeis {
    products: ProductInterfeis[]
    Limit: number
    total:number
     skip: number;
}
