import { Component, OnInit, signal, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Recipe as RecipeModel } from '../../models/recipe.model';
import { RecipeService } from '../../services/recipe';
import { DurationPipe } from '../../pipes/duration-pipe';

@Component({
  selector: 'app-recipe-list',
  standalone: true,
  imports: [CommonModule, RouterLink, DurationPipe, FormsModule],
  templateUrl: './recipe-list.html',
  styleUrl: './recipe-list.css'
})
export class RecipeList implements OnInit {
  private recipeService = inject(RecipeService);

  recipes = signal<RecipeModel[]>([]);
  searchQuery = signal('');

  filteredRecipes = computed(() => {
    const query = this.searchQuery().toLowerCase();
    const allRecipes = this.recipes();

    if (!query) {
      return allRecipes;
    }

    return allRecipes.filter(recipe =>
      recipe.title.toLowerCase().includes(query) ||
      recipe.category.toLowerCase().includes(query)
    );
  });

  ngOnInit() {
    this.recipeService.getRecipes().subscribe((data) => {
      this.recipes.set(data);
    });
  }
}
