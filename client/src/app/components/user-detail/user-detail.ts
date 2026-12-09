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
    if (!this.user) {
      return [];
    }

    return Object.entries(this.user).map(([key, value]): [string, unknown] => {
      if (key === 'address' && this.user?.address) {
        const address = this.user.address;
        return [key, [address.street, address.city, address.country].filter(Boolean).join(', ')];
      }

      return [key, value];
    });
  }
}