import { NgModule } from '@angular/core';
import { PhotoDetailComponent } from './photo-detail/photo-detail.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { FavoritesComponent } from './favorites.component';

@NgModule({
  declarations: [FavoritesComponent, PhotoDetailComponent],
  imports: [SharedModule],
})
export class FavoritesModule {}
