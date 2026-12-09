export interface ErrorDetail {
  field?: string;
  message: string;
}

export interface ErrorResponse {
  success: false;
  error: {
    message: string;
    details?: ErrorDetail[];
  };
}

export interface SuccessResponse<T> {
  success: true;
  data: T;
}
