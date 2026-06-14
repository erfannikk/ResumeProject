import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { ContactService } from '../../../services/contact.service';

@Component({
  selector: 'app-list-number',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatCardModule],
  templateUrl: './list-number.html',
  styleUrl: './list-number.scss',
})
export class ListNumber implements OnInit {
  @Input() isShowList: boolean = false;

  constructor(private contactservice: ContactService) {}

  contacts: any;

  ngOnInit(): void {
    this.contacts = this.contactservice.contacts;
  }
  displayedColumns: string[] = ['name', 'phone'];
}
