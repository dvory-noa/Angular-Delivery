import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { UsersComponent } from './components/users/users.component';
import { SinginComponent } from './components/singin/singin.component';
import { LoginComponent } from './components/login/login.component';
import { AddOrderComponent } from './components/add-order/add-order.component';


export const routes: Routes =
    [
        { path: "", component: HomeComponent },
        { path: "user", component: UsersComponent, children: [{ path: "addOrder", component: AddOrderComponent }] },
        { path: "singin", component: SinginComponent },
        { path: "login", component: LoginComponent }
    ]


