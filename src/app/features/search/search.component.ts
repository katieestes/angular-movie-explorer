import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged, filter, switchMap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MovieCardComponent } from '../../shared/components/movie-card/movie-card.component';
import { Movie } from '../../core/models/movie.model';
import { MovieService } from '../../core/services/movie.service';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [MovieCardComponent],
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css'],
})
export class SearchComponent implements OnInit {
  private movieService = inject(MovieService);
  private destroyRef = inject(DestroyRef);

  searchQuery = signal<string>('');
  searchResults = signal<Movie[]>([]);

  private searchQuery$ = toObservable(this.searchQuery);

  ngOnInit(): void {
    this.searchQuery$
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        filter((query) => query.length > 0),
        switchMap((query) => this.movieService.getSearchResults(query)),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe({
        next: (response) => this.searchResults.set(response.results.filter((movie) => movie.poster_path)),
        error: (error) => console.error('Error fetching search results:', error),
      });
  }
}
