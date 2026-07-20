import { Routes } from '@angular/router';
import { Login } from './layout/auth/pages/login/login';
import { Register } from './layout/auth/pages/register/register';
import { Home } from './shared/pages/home/home';
import { Choose } from './layout/auth/components/choose/choose';
import { StepperDisplay } from './features/tenants/component/stepper-display/stepper-display';
import { Admin } from './features/tenants/pages/admin/admin';


export const routes: Routes = [
    {path:'', redirectTo:'Yetu', pathMatch:'full'},
    {path:'Yetu/Home', component:Home },
    {path:'Yetu/Auth/login', component:Login,data:{hideNavbar:true} },
    {path:'Yetu/Auth/register', component:Register,data:{hideNavbar:true} },
    {path:'Yetu/choose', component:Choose, data:{hideNavbar:true}},
    {path:'Yetu/stepper-display', component:StepperDisplay, data:{hideNavbar:true}},
    {path:'Yetu/admin', component:Admin, data:{hideNavbar:true}}
];
