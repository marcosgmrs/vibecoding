import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';
import { BreadcrumbsComponent } from './components/breadcrumbs/breadcrumbs.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, BreadcrumbsComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
}
