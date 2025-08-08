import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrls: ['./about.css']
})
export class About {
name: string = 'My Monster';
hp: number = 40;
figureCaption: string = 'N 001 Monster';
attackName: string ='Geo Impact';
attackStrenght: number = 60;
attackDescription: string = 'Desrciption';
}
