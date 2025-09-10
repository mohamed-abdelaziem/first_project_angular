import { Routes } from '@angular/router';
import { About } from './about/about';
import { Portfolio } from './portfolio/portfolio';
import { Contact } from './contact/contact';
import { Home } from './home/home';
import { Notfound } from './notfound/notfound';

export const routes: Routes = [
{path : "" , component : Home , title : "Home"},
{path : "about" , component:About , title:"About"},
{path : "portfolio" , component : Portfolio , title:"Portfolio"},
{path : "contact" , component:Contact , title : "Contact"},
{path : "**" , component : Notfound , title : "not found"}
];
