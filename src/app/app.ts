import { Component, signal,inject } from '@angular/core';
import { RouterOutlet,Router, ActivatedRoute} from '@angular/router';
import { Navbar } from './shared/components/navbar/navbar';
import { Footer } from './shared/components/footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Serviceyetu');
  showNavbar = true
}
