import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from './components/header/header/header.component';
import { PhotoCardComponent } from './components/photo-card/photo-card/photo-card.component';
import { InfiniteScrollDirective } from './directives/infinite-scroll.directive';
import { LoaderComponent } from './components/loader/loader/loader.component';
import { MaterialModule } from './material.module';

@NgModule({
  declarations: [
    HeaderComponent,
    PhotoCardComponent,
    LoaderComponent,
    InfiniteScrollDirective,
  ],
  imports: [MaterialModule, CommonModule, RouterModule],
  exports: [
    MaterialModule,
    CommonModule,
    RouterModule,
    HeaderComponent,
    PhotoCardComponent,
    LoaderComponent,
    InfiniteScrollDirective,
  ],
})
export class SharedModule {}
