import { Component, input, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ContactService } from '../../../services/contact.service';

@Component({
  selector: 'app-form-number',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
  ],
  templateUrl: './form-number.html',
  styleUrl: './form-number.scss',
})
export class FormNumber {
  @Input() isShowForm: boolean = false;

  contactForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private contactservice: ContactService,
  ) {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      phone: ['', [Validators.required]],
    });
  }

  onSubmit(): void {
    if (this.contactForm.valid) {
      const newContact = this.contactForm.value;
      this.contactservice.addContact(newContact);
      this.contactForm.reset();
      alert('مخاطب با موفقیت ذخیره شد!');
    }
  }
}
