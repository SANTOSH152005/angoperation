import { Component } from '@angular/core';
import { Drinks } from '../model/drinks';
import { DrinksService } from '../service/drinks.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
drink:Drinks[]=[];
constructor(private service:DrinksService){}
ngOnInit():void{
  this.service.adddetails().subscribe(data=>this.drink=data);
}
getdrinks(){}
}
