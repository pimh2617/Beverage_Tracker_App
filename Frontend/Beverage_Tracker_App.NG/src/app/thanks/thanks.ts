import { ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Users } from '../users';
import { UsersService } from '../services/users-service';

@Component({
  imports: [],
  selector: 'app-thanks',
  styleUrl: './thanks.css',
  templateUrl: './thanks.html',
})
export class Thanks implements OnInit {
  @Input() id!: number;

  constructor(private usersService: UsersService, private router: Router, private cdr: ChangeDetectorRef) { }

  user!: Users;

  ngOnInit(): void {
    this.usersService.getUser(this.id).subscribe(user => {
      this.user = user;
      this.cdr.markForCheck();
    });
  }

  back(): void {
    this.router.navigate(['']);
  }
}