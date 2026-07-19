import { Component } from '@angular/core';
import { OnInit } from '@angular/core';
import { Photo } from 'src/app/core/models/photo.model';
import { FavoritesService } from 'src/app/core/services/favorites.service';
import { PhotoService } from 'src/app/core/services/photo.service';
import { SharedModule } from 'src/app/shared/shared.module';
const PAGE_SIZE = 12;

@Component({
  selector: 'app-photos',
  templateUrl: './photos.component.html',
  styleUrls: ['./photos.component.scss'],
})
export class PhotosComponent implements OnInit {
  photos: Photo[] = [];
  loading: boolean = false;

  constructor(
    private readonly photoService: PhotoService,
    private readonly favoritesService: FavoritesService,
  ) {}

  ngOnInit(): void {
    this.loadMore();
  }

  loadMore(): void {
    if (this.loading) {
      return;
    }
    this.loading = true;
    this.photoService.getPhotos(PAGE_SIZE).subscribe({
      next: (newPhotos) => {
        this.photos = [...this.photos, ...newPhotos];
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading photos:', error);
        this.loading = false;
      },
    });
  }

  isFavorite(photo: Photo): boolean {
    return this.favoritesService.isFavourite(photo.id);
  }

  onPhotoClick(photo: Photo): void {
    this.favoritesService.toggle(photo);
  }

  trackByPhotoId(index: number, photo: Photo): string {
    return photo.id;
  }
}
