import { Injectable } from '@angular/core';
import { Photo } from '../models/photo.model';
import { BehaviorSubject, Observable } from 'rxjs';

const STORAGE_KEY = 'photo-library.favorites';

@Injectable({
  providedIn: 'root',
})
export class FavoritesService {
  private readonly favoriteSubject = new BehaviorSubject<Photo[]>(
    this.loadFromStorage(),
  );

  readonly favorites$: Observable<Photo[]> =
    this.favoriteSubject.asObservable();

  getAll(): Photo[] {
    return this.favoriteSubject.value;
  }

  getById(id: string): Photo | undefined {
    return this.favoriteSubject.value.find((photo) => photo.id === id);
  }

  isFavourite(id: string): boolean {
    return this.favoriteSubject.value.some((photo) => photo.id === id);
  }

  add(photo: Photo): void {
    if (this.isFavourite(photo.id)) {
      return;
    }
    this.updateStorage([...this.favoriteSubject.value, photo]);
  }

  remove(id: string): void {
    this.updateStorage(
      this.favoriteSubject.value.filter((photo) => photo.id !== id),
    );
  }

  toggle(photo: Photo): void {
    if (this.isFavourite(photo.id)) {
      this.remove(photo.id);
    } else {
      this.add(photo);
    }
  }

  private updateStorage(photos: Photo[]): void {
    this.favoriteSubject.next(photos);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(photos));
  }

  private loadFromStorage(): Photo[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }
}
