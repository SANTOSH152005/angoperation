import { Component } from '@angular/core';
import { FormBuilder, FormGroup, MinLengthValidator, Validators } from '@angular/forms';
import { min } from 'rxjs';
import { DrinksService } from 'src/app/service/drinks.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  FormGroup!:FormGroup;
constructor(private service:DrinksService,private fb:FormBuilder){
  this.FormGroup=this.fb.group({
    id:['',[Validators.required]],
    dname:['',[Validators.required,Validators.minLength(4),Validators.maxLength(15)]],
    drating:['',[Validators.required,Validators.minLength(1),Validators.maxLength(5)]],
    dprice:['',[Validators.required]],
  })
}
onsubmit(){
  if(this.FormGroup.valid){
    this.service.adddrink(this.FormGroup.value).subscribe(()=>{
  alert("successfully inserted");
  this.FormGroup.reset();
  })

  }
  else{
    alert("invalid")
  }
}
}
