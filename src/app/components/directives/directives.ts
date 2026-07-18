import { NgClass } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-directives',
  imports: [NgClass],
  templateUrl: './directives.html',
  styleUrl: './directives.css',
})
export class Directives {
  changeBg: string = 'bg-success'

  setSuccess(){
    this.changeBg = 'bg-success'
  }

  removedSuccess() {
    this.changeBg = 'bg-danger'
  }


}
