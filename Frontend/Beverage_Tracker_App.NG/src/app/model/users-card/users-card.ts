import { Component, Input } from '@angular/core';
import { Users } from '../../users';
import { UsersService } from '../../services/users-service';

@Component({
  imports: [],
  selector: 'app-users-card',
  styleUrl: './users-card.css',
  templateUrl: './users-card.html',
})
export class UsersCard {
  constructor(private usersService: UsersService) { }
  @Input() user!: Users;
  deleteUser() {
    this.usersService.deleteUser(this.user.userId).subscribe();
  }
}