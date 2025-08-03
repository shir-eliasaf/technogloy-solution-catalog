import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { SolutionService } from '../../services/solution.service';
import { CategoryService } from '../../services/category.service';

import { Solution } from '../../models/solution.interface';
import { Category } from '../../models/category.interface';

import { SolutionFormComponent } from '../solution-form/solution-form.component';

@Component({
  selector: 'app-solutions-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, SolutionFormComponent],
  templateUrl: './solutions-list.component.html',
  styleUrl: './solutions-list.component.css',
})
export class SolutionsListComponent implements OnInit {
  solutions: Solution[] = [];
  categories: Category[] = [];
  loading = false;
  error: string | null = null;
  showForm = false;
  formLoading = false;
  successMessage: string | null = null;

  searchQuery = '';
  selectedCategory = '';
  isSearching = false;

  constructor(
    private solutionService: SolutionService,
    private categoryService: CategoryService
  ) {}

  ngOnInit(): void {
    this.loadSolutions();
    this.loadCategories();
  }

  loadSolutions(): void {
    this.loading = true;
    this.error = null;

    this.solutionService.getAllSolutionsWithCategories().subscribe({
      next: (solutions) => {
        this.solutions = solutions;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading solutions:', error);
        this.error = 'Failed to load solutions. Please try again later.';
        this.loading = false;
      },
    });
  }

  loadCategories(): void {
    this.categoryService.getAllCategories().subscribe({
      next: (categories) => {
        this.categories = categories;
      },
      error: (error) => {
        console.error('Error loading categories:', error);
      },
    });
  }

  openNewSolutionForm(): void {
    this.showForm = true;
  }

  onCancelForm(): void {
    this.showForm = false;
  }

  openUrl(url: string): void {
    window.open(url, '_blank');
  }

  onSearchInputChange(): void {
    if (this.searchQuery.trim() || this.selectedCategory) {
      this.searchSolutions();
    } else {
      this.loadSolutions();
    }
  }

  onCategoryChange(): void {
    this.onSearchInputChange();
  }

  searchSolutions(): void {
    this.isSearching = true;
    this.error = null;

    this.solutionService
      .searchSolutions(this.searchQuery, this.selectedCategory)
      .subscribe({
        next: (solutions) => {
          this.solutions = solutions;
          this.isSearching = false;
        },
        error: (error) => {
          console.error('Error searching solutions:', error);
          this.error = 'Failed to search solutions. Please try again later.';
          this.isSearching = false;
        },
      });
  }

  clearSearch(): void {
    this.searchQuery = '';
    this.selectedCategory = '';
    this.loadSolutions();
  }

  onSaveSolution(solution: Solution): void {
    this.formLoading = true;

    const { _id, ...solutionData } = solution;

    this.solutionService.createSolution(solutionData).subscribe({
      next: () => {
        this.loadSolutions();
        this.showForm = false;
        this.formLoading = false;
        this.showSuccessMessage('Solution created successfully!');
      },
      error: (error) => {
        console.error('Error creating solution:', error);
        this.error = 'Failed to create solution. Please try again.';
        this.formLoading = false;
      },
    });
  }

  showSuccessMessage(message: string): void {
    this.successMessage = message;
    setTimeout(() => {
      this.successMessage = null;
    }, 3000);
  }

  getCategoryName(category: string | Category | null): string {
    if (!category) return 'Unknown Category';
    if (typeof category === 'string') return category;
    return category.name || 'Unknown Category';
  }

  getCompetitorNames(competitors: string[]): string[] {
    if (!competitors?.length) return [];
    return competitors.map((id) => this.findSolutionNameById(id));
  }

  private findSolutionNameById(id: string): string {
    return this.solutions.find((s) => s._id === id)?.name ?? 'Unknown';
  }
}
