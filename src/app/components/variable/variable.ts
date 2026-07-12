import { Component } from '@angular/core';
import { DataBuinding } from '../data-buinding/data-buinding';

@Component({
  selector: 'app-variable',
  imports: [DataBuinding],
  templateUrl: './variable.html',
  styleUrl: './variable.css',
})
export class Variable {
  doctorName: string = '';

  doctorLists = [
    {id: 1, name: "faysal hossain", hospital: 'ad-din hospital'},
    {id: 2, name: "Shakil", hospital: 'ad-din hospital'},
    {id: 3, name: "Shadik Imran", hospital: 'ad-din hospital'},
    {id: 4, name: "Saif Hasan", hospital: 'ad-din hospital'}
  ]

  constructor() {
    console.log("list of doctors", this.doctorLists);
    
  }

  ngOnInit() {
    console.log("from ngOninit", this.doctorLists);
    
  }
}
