import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { MoviesApi } from '../services/movies-api';
import { Movie } from '../model/models movie';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-movies-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './movies-list.html',
  styleUrl: './movies-list.scss',
})
export class MoviesList implements OnInit {
  private readonly moviesApi = inject(MoviesApi);

  movies: Movie[] = [];

  ngOnInit(): void {
    this.moviesApi.getMovies().subscribe((movies) => {
      // 确保 releaseDate 是 Date 对象，date pipe 才能正确显示
      this.movies = movies.map((m) => ({
        ...m,
        releaseDate: new Date(m.releaseDate)
      }));
    });
  }

  deleteMovie(id?: number): void {
    if (id == null) return;
    this.moviesApi.deleteMovie(id).subscribe(() => {
      this.movies = this.movies.filter((m) => m.id !== id);
    });
  }

  // trackBy 方法提高渲染效率
  trackById(index: number, movie: Movie): number | undefined {
    return movie.id;
  }
}