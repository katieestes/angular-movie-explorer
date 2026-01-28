import { Component, input } from '@angular/core';
import { Movie } from '../../../core/models/movie.model';
import { MovieCardComponent } from '../movie-card/movie-card.component';

@Component({
  selector: 'app-movie-row',
  standalone: true,
  templateUrl: './movie-row.component.html',
  styleUrls: ['./movie-row.component.css'],
  imports: [MovieCardComponent],
})
export class MovieRowComponent {
  movies = input<Movie[] | null>(null);
}
