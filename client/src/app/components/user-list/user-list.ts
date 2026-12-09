import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface UserItem {
  id: number | string;
  name?: string;
  firstname?: string;
  lastname?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  gender?: string;
  address?: {
    street?: string;
    city?: string;
    country?: string;
  };
  phone?: string;
  cell?: string;
}

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-list.html',
  styleUrls: ['./user-list.scss'],
})
export class UserListComponent {
  @Input() users: UserItem[] = [];
  @Input() selectedUser: UserItem | null = null;
  @Output() selectUser = new EventEmitter<UserItem>();

  onSelect(user: UserItem): void {
    this.selectUser.emit(user);
  }
}