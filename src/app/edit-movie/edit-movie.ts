import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MoviesApi } from '../services/movies-api';
import { Movie } from '../model/models movie';

@Component({
  selector: 'app-edit-movie',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-movie.html',
  styleUrl: './edit-movie.scss',
})
export class EditMovie implements OnInit {
  private readonly moviesApi = inject(MoviesApi);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  movie: Movie = {
    id: undefined,
    title: '',
    director: '',
    releaseDate: new Date(),
    rate: undefined,
    synopsis: '',
    image: undefined
  };

  ngOnInit(): void {

    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {

      this.moviesApi.getMovieById(id).subscribe((data) => {

        this.movie = {
          ...data,
          releaseDate: new Date(data.releaseDate)
        };
      });
    }
  }

  updateMovie(): void {
    if (!this.movie.id) return;
    this.moviesApi.updateMovie(this.movie.id, this.movie).subscribe(() => {
      this.router.navigate(['/movies']);
    });
  }
}