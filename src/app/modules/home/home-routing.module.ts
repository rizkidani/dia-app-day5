import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomepageComponent } from './pages/homepage/homepage.component';
import { AuthGuard } from 'src/app/core/guards/auth.guard';
import { HomeComponent } from './home.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { ProfileDetailComponent } from './pages/profile-detail/profile-detail.component';

const routes: Routes = [
  { path: '', 
    component: HomeComponent, 
    canActivate: [AuthGuard],
    children: [
      { path: '', component: HomepageComponent },
      { path: 'profile', component: ProfileComponent },
      { path: 'profile/:id', component: ProfileDetailComponent }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HomeRoutingModule { }
