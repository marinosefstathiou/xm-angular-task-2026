import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { PhotosComponent } from './photos.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { PhotoService } from 'src/app/core/services/photo.service';
import { FavoritesService } from 'src/app/core/services/favorites.service';

describe('PhotosComponent', () => {
  let component: PhotosComponent;
  let fixture: ComponentFixture<PhotosComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [SharedModule],
      declarations: [PhotosComponent],
      providers: [
        { provide: PhotoService, useValue: { getPhotos: () => of([]) } },
        {
          provide: FavoritesService,
          useValue: { isFavourite: () => false, toggle: () => {} },
        },
      ],
    });
    fixture = TestBed.createComponent(PhotosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
