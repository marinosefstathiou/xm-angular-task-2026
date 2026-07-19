import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { Photo } from 'src/app/core/models/photo.model';
import { FavoritesService } from 'src/app/core/services/favorites.service';

@Component({
  selector: 'app-favorites',
  templateUrl: './favorites.component.html',
  styleUrls: ['./favorites.component.scss'],
})
export class FavoritesComponent {
  favorite$: Observable<Photo[]> = this.favoritesService.favorites$;

  constructor(
    private favoritesService: FavoritesService,
    private readonly router: Router,
  ) {}

  onPhotoClick(photo: Photo): void {
    this.router.navigate(['/photo', photo.id]);
  }

  trackById(index: number, photo: Photo): string {
    return photo.id;
  }
}
