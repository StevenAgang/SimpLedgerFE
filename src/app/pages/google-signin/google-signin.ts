import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/account/user-service';

@Component({
  selector: 'app-google',
  imports: [],
  templateUrl: './google-signin.html',
})
export class GoogleSignin implements OnInit {
  constructor(private auth: UserService) {}

  ngOnInit(): void {
    this.callback();
  }

  callback() {
    this.auth.googleCallBack().subscribe({
      next: () => {},
      error: () => {},
    });
  }
}
