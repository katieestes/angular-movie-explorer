import { Component, inject, Input, OnInit, signal } from '@angular/core';
import { Cast, CreditResponse, Movie } from '../../core/models/movie.model';
import { MovieService } from '../../core/services/movie.service';
import { HeaderComponent } from '../../shared/components/header/header.component';

@Component({
  standalone: true,
  selector: 'app-movie-details',
  imports: [HeaderComponent],
  templateUrl: './movie-details.component.html',
  styleUrls: ['./movie-details.component.css'],
})
export class MovieDetailsComponent implements OnInit {
  @Input() id!: string;
  movie = signal<Movie | null>(null);
  credits = signal<CreditResponse | null>(null);
  private movieService = inject(MovieService);

  ngOnInit(): void {
    this.movieService.getMovieDetails(+this.id).subscribe((movie) => {
      this.movie.set(movie);
    });
    this.movieService.getCredits(+this.id).subscribe((credits) => {
      this.credits.set(credits);
    });
  }

  getMoviePosterUrl() {
    if (!this.movie()?.poster_path) return '';
    return `https://image.tmdb.org/t/p/original/${this.movie()?.poster_path}`;
  }

  getBackdropUrl() {
    if (!this.movie()?.backdrop_path) return '';
    return `https://image.tmdb.org/t/p/original${this.movie()?.backdrop_path}`;
  }

  getCastProfileUrl(cast: Cast) {
    if (!cast.profile_path) {
      return `data:image/svg+xml,${encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect fill="#374151" width="100" height="100"/><circle cx="50" cy="35" r="18" fill="#6b7280"/><ellipse cx="50" cy="85" rx="30" ry="25" fill="#6b7280"/></svg>`
      )}`;
    }
    return `https://image.tmdb.org/t/p/w185/${cast.profile_path}`;
  }
}
