import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PhotosComponent } from './features/photos/photos.component';
import { FavoritesComponent } from './features/favorites/favorites.component';
import { PhotoDetailComponent } from './features/favorites/photo-detail/photo-detail.component';

const routes: Routes = [
  { path: '', component: PhotosComponent },
  { path: 'favourites', component: FavoritesComponent },
  { path: 'photo/:id', component: PhotoDetailComponent },
  { path: '**', redirectTo: '' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
