import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserListComponent, UserItem } from '../../components/user-list/user-list';
import { UserDetailComponent } from '../../components/user-detail/user-detail';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [CommonModule, UserListComponent, UserDetailComponent],
  templateUrl: './user.html',
  styleUrls: ['./user.scss'],
})
export class UserComponent {
  users: UserItem[] = [];
  selectedUser: UserItem | null = null;

  onSelectUser(user: UserItem): void {
    this.selectedUser = user;
  }
}