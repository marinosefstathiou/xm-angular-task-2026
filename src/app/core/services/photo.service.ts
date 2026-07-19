import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Photo } from '../models/photo.model';

const MIN_DELAY_MS = 200;
const MAX_DELAY_MS = 300;
const IMAGE_WIDTH = 300;
const IMAGE_HEIGHT = 300;

@Injectable({
  providedIn: 'root',
})
export class PhotoService {
  getPhotos(count: number): Observable<Photo[]> {
    const photos = this.genratePhotos(count);
    return of(photos).pipe(delay(this.randomDelay()));
  }

  private genratePhotos(count: number): Photo[] {
    return Array.from({ length: count }, () => this.createPhoto());
  }

  private createPhoto(): Photo {
    const id = this.generateId();
    const url = `https://picsum.photos/seed/${id}/${IMAGE_WIDTH}/${IMAGE_HEIGHT}`;
    return { id, url };
  }

  private generateId(): string {
    return Math.random().toString(36).substring(2, 15);
  }

  private randomDelay(): number {
    return (
      Math.floor(Math.random() * (MAX_DELAY_MS - MIN_DELAY_MS + 1)) +
      MIN_DELAY_MS
    );
  }
}
