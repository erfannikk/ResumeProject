import { Component, EventEmitter, input, OnInit, Output, output } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  isOpen = input(false);
  @Output() componentSelected = new EventEmitter<'list' | 'form'>();

  selectComponent(type: 'list' | 'form'): void {
    this.componentSelected.emit(type);
  }
}
