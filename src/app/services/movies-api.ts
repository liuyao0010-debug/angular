import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Movie } from '../model/models movie';

@Injectable({
  providedIn: 'root',
})
export class MoviesApi {
  private readonly httpClient = inject(HttpClient);
  private readonly url = "http://localhost:8080/movies";

  getMovies(): Observable<Movie[]> {
    return this.httpClient.get<Movie[]>(this.url);
  }

  getMovieById(id: number): Observable<Movie> {
    return this.httpClient.get<Movie>(`${this.url}/${id}`);
  }

  addMovie(movie: Movie): Observable<Movie> {
    return this.httpClient.post<Movie>(this.url, movie);
  }

  updateMovie(id: number, movie: Movie): Observable<Movie> {
    return this.httpClient.put<Movie>(`${this.url}/${id}`, movie);
  }

  deleteMovie(id: number) {
    return this.httpClient.delete(`${this.url}/${id}`);
  }
}