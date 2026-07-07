interface FormLiveStatusInput {
  isSubmitting: boolean;
  isSuccess: boolean;
  hasError?: boolean;
  loadingMessage: string;
  successMessage: string;
}

export function getFormLiveStatus({
  isSubmitting,
  isSuccess,
  hasError = false,
  loadingMessage,
  successMessage,
}: FormLiveStatusInput) {
  if (hasError) return "";
  if (isSubmitting) return loadingMessage;
  if (isSuccess) return successMessage;
  return "";
}
