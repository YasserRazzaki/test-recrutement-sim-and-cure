import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserItem } from '../user-list/user-list';

@Component({
  selector: 'app-user-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-detail.html',
  styleUrls: ['./user-detail.scss'],
})
export class UserDetailComponent {
  @Input() user: UserItem | null = null;

  get userEntries(): [string, unknown][] {
    return this.user ? Object.entries(this.user) : [];
  }
}