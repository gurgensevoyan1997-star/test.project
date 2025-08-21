import { Routes } from '@angular/router';
import { ContentComponent } from './components/content/content.component';
import { BasketComponent } from './components/basket/basket.component';
import { AdresComponent } from './components/adres/adres.component';
import { LoginComponent } from './components/login/login.component';
import { ProductDetalisComponent } from './components/product-detalis/product-detalis.component';

export const routes: Routes = [
    {path:'', component:ContentComponent},
    {path:'basket', component:BasketComponent},
    {path:'adres', component:AdresComponent},
    {path:'login', component:LoginComponent},
    {path:'product/:id',component: ProductDetalisComponent},
    
];
