import { Component } from '@angular/core';
import { Accueil } from '../../components/accueil/accueil';

@Component({
  selector: 'app-home',
  imports: [Accueil],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
