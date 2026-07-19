import { NgModule } from '@angular/core';
import { PhotosComponent } from './photos.component';
import { SharedModule } from 'src/app/shared/shared.module';

@NgModule({
  declarations: [PhotosComponent],
  imports: [SharedModule],
})
export class PhotosModule {}
