import { Component } from '@angular/core';
import { AuthService } from 'src/app/modules/auth/services/auth.service';
import { HomeModel } from '../../models/home.model';
import { HomeService } from '../../services/home.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent {
  model = new HomeModel();
  
  constructor(private authService: AuthService, private homeService: HomeService) {}

  ngOnInit() {
    this.homeService.getUsers().subscribe({
      next: (res: any) => {
        this.model.users = res;
        console.log("User data successfully retrieved:", res);
      },
      error: (err: any) => {
        console.log(err);
      },
      complete: () => {
        console.log("User data fetched successfully");
      }
    });
  }
}
