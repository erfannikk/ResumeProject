import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private _username = signal<string>('');

  username = this._username.asReadonly();

  setUsername(name: string) {
    this._username.set(name);
  }

  clearUsername() {
    this._username.set('');
  }
}
