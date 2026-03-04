import { Component, inject } from '@angular/core';
import { MoviesApi } from '../services/movies-api';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import { Movie } from '../model/models movie';
import { MovieCard } from './movie-card/movie-card';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule,MovieCard],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {

  private readonly moviesApi = inject(MoviesApi)
  movies$: Observable<Movie[]> = this.moviesApi.getMovies()
}
