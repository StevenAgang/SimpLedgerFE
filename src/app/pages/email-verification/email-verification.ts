import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../../services/account/user-service';
import { Verification } from '../../components/verification/verification';
import { AuthenticationService } from '../../services/authentication/authentication-service';

@Component({
  selector: 'app-verification-page',
  imports: [Verification],
  templateUrl: './email-verification.html',
})
export class EmailVerification implements OnInit {
  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private server: AuthenticationService,
  ) {}

  token: string = '';
  email: string = '';
  id: number = 0;

  ngOnInit(): void {
    this.email = this.server.getEmail();
    this.id = this.server.getId();
    this.route.paramMap.subscribe((params) => {
      this.token = params.get('token') ?? '';
    });
  }

  //Todo: Create a component for reusable verification code template
}
