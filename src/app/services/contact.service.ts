import { Injectable, signal } from '@angular/core';

export interface Contact {
  name: string;
  phone: string;
}

@Injectable({
  providedIn: 'root',
})
export class ContactService {
  private contactsSignal = signal<Contact[]>([]);

  readonly contacts = this.contactsSignal.asReadonly();

  addContact(contact: Contact): void {
    this.contactsSignal.update((contacts) => [...contacts, contact]);
  }
}
