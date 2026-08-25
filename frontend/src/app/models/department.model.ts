export interface DepartmentResponse {
  encryptedId: string;
  departmentCode: string;
  departmentName: string;
  description: string;
  status: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface DepartmentRequest {
  departmentCode: string;
  departmentName: string;
  description: string;
  status: boolean;
}
