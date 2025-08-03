import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Solution } from '../models/solution.interface';

@Injectable({
  providedIn: 'root',
})
export class SolutionService {
  private apiUrl = 'http://localhost:3000/solutions'; // Solutions service runs on port 3000

  constructor(private http: HttpClient) {}

  getAllSolutions(): Observable<Solution[]> {
    return this.http.get<Solution[]>(this.apiUrl);
  }

  getAllSolutionsWithCategories(): Observable<Solution[]> {
    return this.http.get<Solution[]>(
      `${this.apiUrl}?populate=category,competitors`
    );
  }

  getSolutionById(id: string): Observable<Solution> {
    return this.http.get<Solution>(`${this.apiUrl}/${id}`);
  }

  searchSolutions(query?: string, category?: string): Observable<Solution[]> {
    let params = '';
    if (query || category) {
      const searchParams = new URLSearchParams();
      if (query) searchParams.append('query', query);
      if (category) searchParams.append('category', category);
      params = `?${searchParams.toString()}`;
    }
    return this.http.get<Solution[]>(`${this.apiUrl}/search${params}`);
  }

  createSolution(solution: Omit<Solution, '_id'>): Observable<Solution> {
    return this.http.post<Solution>(this.apiUrl, solution);
  }

  addCompetitor(
    solutionId: string,
    competitorId: string
  ): Observable<Solution> {
    return this.http.post<Solution>(
      `${this.apiUrl}/${solutionId}/competitors`,
      {
        competitorId: competitorId,
      }
    );
  }
}
