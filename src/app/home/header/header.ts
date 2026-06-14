import { Component, inject, output } from '@angular/core';
import { UserService } from '../../services/user.service';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [MatIconModule, MatButtonModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  private userService = inject(UserService);
  username = this.userService.username;

  images = [
    {
      id: 1,
      imageSrc: '/img/person.jpg',
      imageAlt: ' ادمک ',
    },
  ];

  menuClick = output<void>();

  toggleMenu() {
    this.menuClick.emit();
  }
}
