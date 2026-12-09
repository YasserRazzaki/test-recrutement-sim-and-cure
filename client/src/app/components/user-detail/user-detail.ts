import { Component, Input } from '@angular/core';
import { UserItem } from '../user-list/user-list';

@Component({
  selector: 'app-user-detail',
  templateUrl: './user-detail.html',
  styleUrls: ['./user-detail.scss']
})
export class UserDetailComponent {
  @Input() user: UserItem | null = null;

  get userEntries(): [string, unknown][] {
    return this.user ? Object.entries(this.user) : [];
  }
}