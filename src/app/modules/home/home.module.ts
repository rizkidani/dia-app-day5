import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HomeRoutingModule } from './home-routing.module';
import { HomepageComponent } from './pages/homepage/homepage.component';
import { HomeComponent } from './home.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { ProfileDetailComponent } from './pages/profile-detail/profile-detail.component';


@NgModule({
  declarations: [
    HomepageComponent,
    HomeComponent,
    ProfileComponent,
    ProfileDetailComponent
  ],
  imports: [
    CommonModule,
    HomeRoutingModule
  ]
})
export class HomeModule { }
