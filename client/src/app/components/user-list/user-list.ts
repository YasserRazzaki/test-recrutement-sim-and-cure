import { Component, EventEmitter, Input, Output } from '@angular/core';

export interface UserItem {
  id: number | string;
  name?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  [key: string]: unknown;
}

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.html',
  styleUrls: ['./user-list.scss']
})
export class UserListComponent {
  @Input() users: UserItem[] = [];
  @Input() selectedUser: UserItem | null = null;
  @Output() selectUser = new EventEmitter<UserItem>();

  onSelect(user: UserItem): void {
    this.selectUser.emit(user);
  }
}