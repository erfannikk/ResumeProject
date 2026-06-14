import { Component, signal } from '@angular/core';
import { Header } from './header/header';
import { Sidebar } from './sidebar/sidebar';
import { FormNumber } from './page/form-number/form-number';
import { ListNumber } from './page/list-number/list-number';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [Header, Sidebar, FormNumber, ListNumber],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  isSidebarOpen = signal(false);
  activeComponent: 'list' | 'form' | null = null;

  toggleSidebar() {
    this.isSidebarOpen.update((value) => !value);
  }
  showComponent(componentName: 'list' | 'form'): void {
    if (this.activeComponent === componentName) {
      this.activeComponent = null;
    } else {
      this.activeComponent = componentName;
    }
  }
}
