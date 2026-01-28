import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeaderComponent } from '../../shared/components/header/header.component';
import { MovieService } from '../../core/services/movie.service';
import { Movie } from '../../core/models/movie.model';
import { MovieRowComponent } from '../../shared/components/movie-row/movie-row.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HeaderComponent, MovieRowComponent, RouterLink],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent implements OnInit, OnDestroy {
  private movieService = inject(MovieService);
  private rotationIntervalId: ReturnType<typeof setInterval> | null = null;

  featuredMovies = signal<Movie[] | null>(null);
  trendingMovies = signal<Movie[] | null>(null);
  actionMovies = signal<Movie[] | null>(null);
  comedyMovies = signal<Movie[] | null>(null);
  dramaMovies = signal<Movie[] | null>(null);
  romanceMovies = signal<Movie[] | null>(null);
  horrorMovies = signal<Movie[] | null>(null);
  scienceFictionMovies = signal<Movie[] | null>(null);
  animationMovies = signal<Movie[] | null>(null);
  documentaryMovies = signal<Movie[] | null>(null);
  warMovies = signal<Movie[] | null>(null);
  westernMovies = signal<Movie[] | null>(null);
  musicMovies = signal<Movie[] | null>(null);
  mysteryMovies = signal<Movie[] | null>(null);
  currentFeaturedMovieIndex = signal<number>(0);
  currentFeaturedMovie = signal<Movie | null>(null);

  currentFeaturedMovieBackdropImage = () => {
    const movie = this.featuredMovies()?.find(
      (movie) => movie.id === this.currentFeaturedMovie()?.id
    );
    if (!movie?.backdrop_path) return '';
    return `https://image.tmdb.org/t/p/original/${movie.backdrop_path}`;
  };

  private filterMoviesWithPosters(movies: Movie[]): Movie[] {
    return movies.filter((movie) => movie.poster_path);
  }

  ngOnInit(): void {
    this.movieService.getFeaturedMovies().subscribe({
      next: (movies) => {
        const moviesWithPosters = this.filterMoviesWithPosters(movies);
        this.featuredMovies.set(moviesWithPosters.slice(0, 5));
        this.trendingMovies.set(moviesWithPosters.slice(0, 30));
        this.currentFeaturedMovie.set(moviesWithPosters[0]);
        this.startFeaturedMovieRotation();
      },
      error: (error) => console.error('Error fetching featured movie:', error),
    });

    // Fetch Action movies (genre ID 28)
    this.movieService.getMoviesByGenre(28).subscribe({
      next: (response) =>
        this.actionMovies.set(this.filterMoviesWithPosters(response.results).slice(0.3)),
      error: (error) => console.error('Error fetching action movies:', error),
    });

    // Fetch Comedy movies (genre ID 35)
    this.movieService.getMoviesByGenre(35).subscribe({
      next: (response) =>
        this.comedyMovies.set(this.filterMoviesWithPosters(response.results).slice(0.3)),
      error: (error) => console.error('Error fetching comedy movies:', error),
    });

    // Fetch Drama movies (genre ID 18)
    this.movieService.getMoviesByGenre(18).subscribe({
      next: (response) =>
        this.dramaMovies.set(this.filterMoviesWithPosters(response.results).slice(0.3)),
      error: (error) => console.error('Error fetching drama movies:', error),
    });

    // Fetch Romance movies (genre ID 10749)
    this.movieService.getMoviesByGenre(10749).subscribe({
      next: (response) =>
        this.romanceMovies.set(this.filterMoviesWithPosters(response.results).slice(0.3)),
      error: (error) => console.error('Error fetching romance movies:', error),
    });

    // Fetch Horror movies (genre ID 27)
    this.movieService.getMoviesByGenre(27).subscribe({
      next: (response) =>
        this.horrorMovies.set(this.filterMoviesWithPosters(response.results).slice(0.3)),
      error: (error) => console.error('Error fetching horror movies:', error),
    });

    // Fetch Science Fiction movies (genre ID 878)
    this.movieService.getMoviesByGenre(878).subscribe({
      next: (response) =>
        this.scienceFictionMovies.set(this.filterMoviesWithPosters(response.results).slice(0.3)),
      error: (error) => console.error('Error fetching science fiction movies:', error),
    });

    // Fetch Animation movies (genre ID 16)
    this.movieService.getMoviesByGenre(16).subscribe({
      next: (response) =>
        this.animationMovies.set(this.filterMoviesWithPosters(response.results).slice(0.3)),
      error: (error) => console.error('Error fetching animation movies:', error),
    });

    // Fetch Documentary movies (genre ID 99)
    this.movieService.getMoviesByGenre(99).subscribe({
      next: (response) =>
        this.documentaryMovies.set(this.filterMoviesWithPosters(response.results).slice(0.3)),
      error: (error) => console.error('Error fetching documentary movies:', error),
    });

    // Fetch War movies (genre ID 10752)
    this.movieService.getMoviesByGenre(10752).subscribe({
      next: (response) =>
        this.warMovies.set(this.filterMoviesWithPosters(response.results).slice(0.3)),
      error: (error) => console.error('Error fetching war movies:', error),
    });

    // Fetch Western movies (genre ID 37)
    this.movieService.getMoviesByGenre(37).subscribe({
      next: (response) =>
        this.westernMovies.set(this.filterMoviesWithPosters(response.results).slice(0.3)),
      error: (error) => console.error('Error fetching western movies:', error),
    });

    // Fetch Music movies (genre ID 10402)
    this.movieService.getMoviesByGenre(10402).subscribe({
      next: (response) =>
        this.musicMovies.set(this.filterMoviesWithPosters(response.results).slice(0.3)),
      error: (error) => console.error('Error fetching music movies:', error),
    });

    // Fetch Mystery movies (genre ID 9648)
    this.movieService.getMoviesByGenre(9648).subscribe({
      next: (response) =>
        this.mysteryMovies.set(this.filterMoviesWithPosters(response.results).slice(0.3)),
      error: (error) => console.error('Error fetching mystery movies:', error),
    });
  }

  startFeaturedMovieRotation() {
    this.rotationIntervalId = setInterval(() => {
      const nextIndex = (this.currentFeaturedMovieIndex() + 1) % 5;
      this.currentFeaturedMovieIndex.set(nextIndex);
      this.currentFeaturedMovie.set(this.featuredMovies()?.[nextIndex] ?? null);
      console.log(this.currentFeaturedMovie());
    }, 10000);
  }

  goToMovie(index: number): void {
    this.currentFeaturedMovieIndex.set(index);
    this.currentFeaturedMovie.set(this.featuredMovies()?.[index] ?? null);
    // Reset the timer so the selected movie displays for the full 10 seconds
    if (this.rotationIntervalId) {
      clearInterval(this.rotationIntervalId);
    }
    this.startFeaturedMovieRotation();
  }

  ngOnDestroy(): void {
    if (this.rotationIntervalId) {
      clearInterval(this.rotationIntervalId);
    }
  }
}
