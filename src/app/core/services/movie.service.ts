import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { map, Observable } from 'rxjs';
import { CreditResponse, GenreResponse, Movie, MovieResponse } from '../models/movie.model';

@Injectable({
  providedIn: 'root',
})
export class MovieService {
  private http = inject(HttpClient);
  private tmdbBaseUrl = environment.tmdbBaseUrl;
  private headers = new HttpHeaders({
    'Content-Type': 'application/json',
    Authorization: `Bearer ${environment.tmdbApiAccessToken}`,
  });

  getPopularMovies(): Observable<MovieResponse> {
    return this.http.get<MovieResponse>(`${this.tmdbBaseUrl}/movie/popular`, {
      headers: this.headers,
    });
  }

  getFeaturedMovies(): Observable<Movie[]> {
    return this.getPopularMovies().pipe(
      map((response: MovieResponse): Movie[] =>
        response.results.filter((movie) => movie.original_language === 'en')
      )
    );
  }

  getTrendingMovies(): Observable<Movie[]> {
    return this.getPopularMovies().pipe(
      map((response: MovieResponse): Movie[] =>
        response.results.filter((movie) => movie.original_language === 'en')
      )
    );
  }

  getMovieDetails(movieId: number): Observable<Movie> {
    return this.http.get<Movie>(`${this.tmdbBaseUrl}/movie/${movieId}`, {
      headers: this.headers,
    });
  }

  getGenres(): Observable<GenreResponse> {
    return this.http.get<GenreResponse>(`${this.tmdbBaseUrl}/genre/movie/list`, {
      headers: this.headers,
    });
  }

  getMoviesByGenre(genreId: number): Observable<MovieResponse> {
    return this.http.get<MovieResponse>(`${this.tmdbBaseUrl}/discover/movie`, {
      headers: this.headers,
      params: {
        with_genres: genreId.toString(),
        with_original_language: 'en',
      },
    });
  }

  getSearchResults(searchQuery: string, minPopularity: number = 2): Observable<MovieResponse> {
    return this.http
      .get<MovieResponse>(`${this.tmdbBaseUrl}/search/movie`, {
        headers: this.headers,
        params: {
          query: searchQuery,
          include_adult: 'false',
        },
      })
      .pipe(
        map((response) => ({
          ...response,
          results: response.results.filter(
            (movie) => !movie.adult && movie.popularity >= minPopularity
          ),
        }))
      );
  }

  getCredits(movieId: number): Observable<CreditResponse> {
    return this.http.get<CreditResponse>(`${this.tmdbBaseUrl}/movie/${movieId}/credits`, {
      headers: this.headers,
    });
  }
}
