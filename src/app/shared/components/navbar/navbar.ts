import { Component,ApplicationConfig,inject} from '@angular/core';
import { Router } from '@angular/router';
import { RouterLink } from '@angular/router';
import { Auth } from '../../../core/service/auth';
import { provideLucideIcons,LucideMenu  } from '@lucide/angular';


export const appConfig: ApplicationConfig = {
  providers: [
    provideLucideIcons(LucideMenu),
  ]
};

@Component({
  selector: 'app-navbar',
  imports:[LucideMenu,RouterLink ],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})


export class Navbar {
  public authService = inject(Auth)
  router = inject(Router)
  
  logout(){
    this.authService.logout()
    this.router.navigate(['/login']);
  }
}
