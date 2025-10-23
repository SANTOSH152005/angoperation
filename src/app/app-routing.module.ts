import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DrinkdetailsComponent } from './navigatingcomponent/drinkdetails/drinkdetails.component';
import { NavbarComponent } from './navbar/navbar.component';

const routes: Routes = [];
{path:'getdrinks/:id',Component:NavbarComponent}

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
