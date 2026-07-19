import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Photo } from 'src/app/core/models/photo.model';

@Component({
  selector: 'app-photo-card',
  templateUrl: './photo-card.component.html',
  styleUrls: ['./photo-card.component.scss'],
})
export class PhotoCardComponent {
  @Input() photo!: Photo;
  @Input() isFavourite: boolean = false;

  @Output() cardClick = new EventEmitter<Photo>();

  onClick() {
    this.cardClick.emit(this.photo);
  }
}
