import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Movie } from '../model/models movie';
import { FormsModule, NgModel } from '@angular/forms';
import { MoviesApi } from '../services/movies-api';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-movie',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './add-movie.html',
  styleUrl: './add-movie.scss',
})
export class AddMovie {
  private readonly moviesApi = inject(MoviesApi);
  private readonly router = inject(Router);

  addMovie(): void {
    this.moviesApi.addMovie(this.movie).subscribe(
        () => this.router.navigate(['/movies'])
    );
 }

  movie: Movie = {
    title: '',
    director: '',
    releaseDate: new Date(),
    synopsis: '',
    id: undefined,
    rate: undefined, 
    image: undefined
  
  

  }


}
