import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { UsersCard } from '../users-card/users-card';
import { Users } from '../../users';
import { UsersService } from '../../services/users-service';


@Component({
  imports: [UsersCard],
  selector: 'app-users-list',
  styleUrl: './users-list.css',
  templateUrl: './users-list.html',
})
export class UsersList implements OnInit {
  constructor(private usersService: UsersService, private cdr: ChangeDetectorRef) { }
  users: Users[] = []; // Initialized with an empty array
  ngOnInit(): void {
    this.usersService.getUsers().subscribe(
      users => {
        console.log('API response:', users);
        this.users = users;
        this.cdr.markForCheck();
      },
      error => {
        console.error('API error fetching users:', error);
      }
    )
  }
}
