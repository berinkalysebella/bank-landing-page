import { Component, Input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { About } from '../about/about';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
@Input({
  
}) about: About = new About();

// name: string = 'My Monster';
// @ Input()hp: number = 40;
// @ Input()figureCaption: string = 'N 001 Monster';
// @ Input()attackName: string ='Geo Impact'
// @ Input()attackStrenght: number = 60;
// @ Input()attackDescription: string = 'This is a long Desrciption'

}
