import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Movie } from '../../../core/models/movie.model';

@Component({
  standalone: true,
  selector: 'app-movie-card',
  imports: [RouterLink],
  templateUrl: './movie-card.component.html',
  styleUrls: ['./movie-card.component.css'],
})
export class MovieCardComponent {
  constructor() {}
  movie = input<Movie | null>(null);

  getMoviePosterUrl() {
    if (!this.movie()?.poster_path) return '';
    return `https://image.tmdb.org/t/p/original/${this.movie()?.poster_path}`;
  }
}
