import { AdresInterfeis } from "./adresinterfeis";



export interface UserInterfeis {
     id: number,
     firstName: string ,
     lastName: string,
     age: number,
     email: string,
     address: AdresInterfeis,
}