import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { DepartmentRequest } from '../../models/department.model';
import { SuccessResponse } from '../../models/common/api-response.model';
import { environment } from '../../../environments/environment.production';
import { AuthStorage } from '../../auth/storage/authStorage.util';

@Service()
export class DepartmentService {
  private httpClient = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/departments`;

  createDepartment(request: DepartmentRequest): Observable<SuccessResponse> {
    const token = AuthStorage.getToken();
    const api = `${this.baseUrl}/create`;

    return this.httpClient.post<SuccessResponse>(api, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }
}
