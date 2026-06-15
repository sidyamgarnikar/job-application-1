import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  

  title = 'job-application-1';
 @ViewChild('jobform') jobform!: NgForm
 
skills= {
  html : false,
  css : false,
  js : false,
  angular : false
  
}
isskillselect() : boolean{
  return Object.values(this.skills).some(s=> s)
}


  submitted: boolean = false;

  // isskillselect() {
   
  // }

   onsubmit(){
  
    
    if(this.jobform.invalid){
      return this.jobform.control.markAllAsTouched()
    }
    console.log(this.jobform.value);

    if(!this.isskillselect()){
      return;

    }
    this.jobform.reset()
  }

}


 

