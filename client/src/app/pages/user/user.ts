import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserListComponent, UserItem } from '../../components/user-list/user-list';
import { UserDetailComponent } from '../../components/user-detail/user-detail';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [CommonModule, UserListComponent, UserDetailComponent],
  templateUrl: './user.html',
  styleUrls: ['./user.scss'],
})
export class UserComponent implements OnInit {
  users: UserItem[] = [];
  selectedUser: UserItem | null = null;
  errorMessage = '';

  constructor(
    private userService: UserService,
    private changeDetector: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.userService.getUsers().subscribe({
      next: (users) => {
        this.users = users;
        this.changeDetector.markForCheck();
      },
      error: () => {
        this.errorMessage = 'Impossible de charger les utilisateurs.';
        this.changeDetector.markForCheck();
      },
    });
  }

  onSelectUser(user: UserItem): void {
    this.selectedUser = user;
  }
}