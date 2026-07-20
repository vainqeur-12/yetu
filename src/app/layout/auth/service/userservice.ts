import { Injectable,inject} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environment/environment';
import { registerUser } from '../../../core/models/user';
import { loginUser } from '../../../core/models/user';

@Injectable({
  providedIn: 'root',
})
export class Userservice {
    httpclient = inject(HttpClient)
    baseUrl = environment.apiUrl
    loginUrl = environment.apilogin

  CreateRegisterUser( registerUser: registerUser ){
      return this.httpclient.post<registerUser>(this.baseUrl, registerUser);
  }

  login(loginUser: loginUser){
    return this.httpclient.post<loginUser>(this.loginUrl, loginUser);
  }
}
