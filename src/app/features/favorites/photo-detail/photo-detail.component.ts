import { Component } from '@angular/core';
import { FavoritesService } from 'src/app/core/services/favorites.service';
import { ActivatedRoute, Router } from '@angular/router';
import { OnInit } from '@angular/core';
import { Photo } from 'src/app/core/models/photo.model';

@Component({
  selector: 'app-photo-detail',
  templateUrl: './photo-detail.component.html',
  styleUrls: ['./photo-detail.component.scss'],
})
export class PhotoDetailComponent implements OnInit {
  photo: Photo | undefined;

  constructor(
    private readonly router: Router,
    private readonly route: ActivatedRoute,
    private readonly favoritesService: FavoritesService,
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.photo = id ? this.favoritesService.getById(id) : undefined;
  }

  removeFromFavorites(): void {
    if (!this.photo) {
      return;
    }
    this.favoritesService.remove(this.photo.id);
    this.router.navigate(['/favourites']);
  }
}
