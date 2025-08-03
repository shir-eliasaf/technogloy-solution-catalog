import {
  Component,
  EventEmitter,
  Input,
  Output,
  ViewChild,
  ElementRef,
  OnInit,
  OnChanges,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Solution } from '../../models/solution.interface';
import { Category } from '../../models/category.interface';
import { CategoryService } from '../../services/category.service';
import { SolutionService } from '../../services/solution.service';

@Component({
  selector: 'app-solution-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './solution-form.component.html',
  styleUrl: './solution-form.component.css',
})
export class SolutionFormComponent implements OnInit, OnChanges {
  @Input() solution?: Solution;
  @Input() isVisible = false;
  @Input() loading = false;

  @Output() save = new EventEmitter<Solution>();
  @Output() cancel = new EventEmitter<void>();

  @ViewChild('competitorSelect', { static: false })
  competitorSelect!: ElementRef;

  solutionForm!: FormGroup;

  versions: string[] = [];
  selectedCompetitors: string[] = [];
  categories: Category[] = [];
  allSolutions: Solution[] = [];

  categoriesLoading = false;
  solutionsLoading = false;

  constructor(
    private fb: FormBuilder,
    private categoryService: CategoryService,
    private solutionService: SolutionService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadCategories();
    this.loadAllSolutions();
  }

  ngOnChanges(): void {
    if (this.isVisible) {
      this.resetForm();
    }
  }

  private initForm(): void {
    this.versions = this.solution?.versions || [];
    this.selectedCompetitors = this.solution?.competitors || [];

    const categoryValue =
      typeof this.solution?.category === 'string'
        ? this.solution.category
        : this.solution?.category?._id || '';

    this.solutionForm = this.fb.group({
      name: [
        this.solution?.name || '',
        [Validators.required, Validators.minLength(2)],
      ],
      description: [
        this.solution?.description || '',
        [Validators.required, Validators.minLength(10)],
      ],
      category: [categoryValue, [Validators.required]],
      url: [
        this.solution?.url || '',
        [Validators.required, Validators.pattern('https?://.+')],
      ],
      releaseYear: [
        this.solution?.releaseYear || new Date().getFullYear(),
        [
          Validators.required,
          Validators.min(1900),
          Validators.max(new Date().getFullYear() + 1),
        ],
      ],
      versions: [this.versions, [Validators.required, Validators.minLength(1)]],
      versionInput: [''],
    });
  }

  private resetForm(): void {
    this.solution = this.solution || undefined;
    this.initForm();
  }

  private loadCategories(): void {
    this.categoriesLoading = true;
    this.categoryService.getAllCategories().subscribe({
      next: (categories) => {
        this.categories = categories;
        this.categoriesLoading = false;
      },
      error: (error) => {
        console.error('Error loading categories:', error);
        this.categoriesLoading = false;
      },
    });
  }

  private loadAllSolutions(): void {
    this.solutionsLoading = true;
    this.solutionService.getAllSolutions().subscribe({
      next: (solutions) => {
        this.allSolutions = solutions;
        this.solutionsLoading = false;
      },
      error: (error) => {
        console.error('Error loading solutions:', error);
        this.solutionsLoading = false;
      },
    });
  }

  addVersion(): void {
    const versionInput = this.solutionForm.get('versionInput')?.value?.trim();
    if (versionInput && !this.versions.includes(versionInput)) {
      this.versions.push(versionInput);
      this.solutionForm.patchValue({ versions: [...this.versions] });
      this.solutionForm.get('versionInput')?.setValue('');
    }
  }

  removeVersion(index: number): void {
    this.versions.splice(index, 1);
    this.solutionForm.patchValue({ versions: [...this.versions] });
  }

  addCompetitor(competitorId: string): void {
    if (competitorId && !this.selectedCompetitors.includes(competitorId)) {
      this.selectedCompetitors.push(competitorId);
      this.solutionForm.patchValue({
        competitors: [...this.selectedCompetitors],
      });

      if (this.competitorSelect) {
        this.competitorSelect.nativeElement.value = '';
      }
    }
  }

  removeCompetitor(competitorId: string): void {
    this.selectedCompetitors = this.selectedCompetitors.filter(
      (id) => id !== competitorId
    );
    this.solutionForm.patchValue({
      competitors: [...this.selectedCompetitors],
    });
  }

  getCompetitorName(competitorId: string): string {
    return (
      this.allSolutions.find((s) => s._id === competitorId)?.name || 'Unknown'
    );
  }

  isCompetitorDisabled(solutionId: string): boolean {
    return (
      this.selectedCompetitors.includes(solutionId) ||
      solutionId === this.solution?._id
    );
  }

  onSubmit(): void {
    Object.keys(this.solutionForm.controls).forEach((key) => {
      this.solutionForm.get(key)?.markAsTouched();
    });

    if (this.isFormValid()) {
      const formValue = this.solutionForm.value;
      const solution: Solution = {
        _id: this.solution?._id || '',
        name: formValue.name,
        description: formValue.description,
        category: formValue.category,
        url: formValue.url,
        releaseYear: formValue.releaseYear,
        versions: this.versions,
        competitors: this.selectedCompetitors,
      };
      this.save.emit(solution);
    }
  }

  onCancel(): void {
    this.cancel.emit();
  }

  getErrorMessage(controlName: string): string {
    const control = this.solutionForm.get(controlName);
    if (!control?.errors) return '';

    const fieldLabel =
      controlName.charAt(0).toUpperCase() + controlName.slice(1);

    if (control.hasError('required')) {
      return `${fieldLabel} is required`;
    }
    if (control.hasError('minlength')) {
      return `${fieldLabel} must be at least ${
        control.getError('minlength').requiredLength
      } characters`;
    }
    if (control.hasError('pattern')) {
      return 'Please enter a valid URL starting with http:// or https://';
    }
    if (control.hasError('min')) {
      return `${fieldLabel} must be at least ${control.getError('min').min}`;
    }
    if (control.hasError('max')) {
      return `${fieldLabel} cannot be greater than ${
        control.getError('max').max
      }`;
    }

    return '';
  }

  getFormValidationErrors(): string[] {
    const errors: string[] = [];
    Object.keys(this.solutionForm.controls).forEach((key) => {
      const control = this.solutionForm.get(key);
      if (control?.errors) {
        errors.push(`${key}: ${JSON.stringify(control.errors)}`);
      }
    });
    return errors;
  }

  isFormValid(): boolean {
    const form = this.solutionForm.value;
    return (
      form.name?.trim().length >= 2 &&
      form.description?.trim().length >= 10 &&
      !!form.category?.trim() &&
      !!form.url?.trim() &&
      this.versions.length > 0
    );
  }
}
