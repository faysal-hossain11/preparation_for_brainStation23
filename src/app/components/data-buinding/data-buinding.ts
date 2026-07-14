import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-buinding',
  imports: [FormsModule],
  templateUrl: './data-buinding.html',
  styleUrl: './data-buinding.css',
})
export class DataBuinding {

  selecedValue: string = '';

  checked: boolean = false;
  
  
  
  onDropdownChange: string = 'asdfasdf';

  constructor(){
    console.log('onDropdownChange', this.onDropdownChange);
    
  }

  ngOnInit(){
    console.log(this.onDropdownChange);
    
  }



}
