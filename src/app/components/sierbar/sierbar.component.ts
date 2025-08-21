import { Component } from '@angular/core';
import { CategoryInterfeis } from '../../Interfesis/CategoryInterfeis';


@Component({
  selector: 'app-sierbar',
  imports: [],
  templateUrl: './sierbar.component.html',
  styleUrl: './sierbar.component.scss'
})
export class SierbarComponent {

  sidebarItems: Array<CategoryInterfeis> = [
  { name: "Бренды",                 img: "https://cdn.jsdelivr.net/npm/feather-icons@4.29.0/dist/icons/award.svg" }, 
  { name: "Экспресс",               img: "https://cdn.jsdelivr.net/npm/feather-icons@4.29.0/dist/icons/truck.svg" },
  { name: "Женщинам",               img: "https://cdn.jsdelivr.net/npm/feather-icons@4.29.0/dist/icons/user.svg" },       
  { name: "Обувь",                  img: "https://cdn.jsdelivr.net/npm/feather-icons@4.29.0/dist/icons/shopping-bag.svg" },
  { name: "Детям",                  img: "https://cdn.jsdelivr.net/npm/feather-icons@4.29.0/dist/icons/smile.svg" },
  { name: "Мужчинам",               img: "https://cdn.jsdelivr.net/npm/feather-icons@4.29.0/dist/icons/user-check.svg" },  
  { name: "Дом",                    img: "https://cdn.jsdelivr.net/npm/feather-icons@4.29.0/dist/icons/home.svg" },       
  { name: "Красота",                img: "https://cdn.jsdelivr.net/npm/feather-icons@4.29.0/dist/icons/heart.svg" }, 
  { name: "Аксессуары",             img: "https://cdn.jsdelivr.net/npm/feather-icons@4.29.0/dist/icons/tag.svg" },   
  { name: "Электроника",            img: "https://cdn.jsdelivr.net/npm/feather-icons@4.29.0/dist/icons/cpu.svg" }, 
  { name: "Игрушки",                img: "https://cdn.jsdelivr.net/npm/feather-icons@4.29.0/dist/icons/gift.svg" },     
  { name: "Мебель",                 img: "https://cdn.jsdelivr.net/npm/feather-icons@4.29.0/dist/icons/box.svg" },  
  { name: "18+ Товары для взрослых", img: "https://cdn.jsdelivr.net/npm/feather-icons@4.29.0/dist/icons/alert-octagon.svg"},
  { name: "Продукты",               img: "https://cdn.jsdelivr.net/npm/feather-icons@4.29.0/dist/icons/shopping-cart.svg"},
  { name: "Цветы",                  img: "https://cdn.jsdelivr.net/npm/feather-icons@4.29.0/dist/icons/sun.svg" },        
  { name: "Бытовая техника",        img: "https://cdn.jsdelivr.net/npm/feather-icons@4.29.0/dist/icons/monitor.svg" }      
]; 

}
