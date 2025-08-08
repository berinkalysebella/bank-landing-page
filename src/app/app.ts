import { About } from './Components/about/about';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Home } from './Components/home/home';

@Component({
  selector: 'app-root',
  imports: [Home],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('bank-landing-page');
 about1!: About;

 constructor(){
  this.about1= new About();
  this.about1.name= 'Pik'
  this.about1.hp= 40;
  this.about1.figureCaption= 'N 003 Monster';
 

 }
}
