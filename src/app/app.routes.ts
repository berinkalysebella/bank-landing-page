import { appConfig } from './app.config';
import { ApplicationConfig, Component } from '@angular/core';
import { provideRouter, Routes } from '@angular/router';
import { Home } from './Components/home/home';
import { About } from './Components/about/about';

export const routes: Routes = [
    {path:'', component:Home},
    {path:'About', component:About}
];

// export const appConfig: ApplicationConfig ={
//     providers: [provideRouter(routes)]
// };
