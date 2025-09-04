import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { routes } from './app.routes';
import { CustomersService } from './services/customers.service';
// import { AreaModule } from './models/d/d.module';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,HomeComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  providers:[CustomersService]

})
export class AppComponent {
  title = 'dvory';
  
}
