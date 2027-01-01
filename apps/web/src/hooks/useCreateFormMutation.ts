'use client';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { ROUTES } from '@/common/constants/routes';
import { QuestionStepForm } from '@/common/model/applicationForm';
import { postApplicantForm } from '@/components/admin/applicationForm/createform/step3/api/step3';
import { CustomHttpError } from '@/common/apis/apiClient';
import { getErrorMessage } from '@/common/util/getErrorMessage';
import { invalidateClubQueries } from '@/common/util/invalidateClubQueries';
import { requestClubRevalidation } from '@/components/admin/clubInfo/api/requestClubRevalidation';
import { clearFormSession } from '@/common/util/sessionStorageUtil';

export const useCreateFormMutation = () => {
  const queryClient = useQueryClient();
  const router = useRouter();

  const createFormMutation = useMutation({
    mutationFn: async ({ clubId, formData }: { clubId: string; formData: QuestionStepForm }) => {
      const response = await postApplicantForm(clubId, formData);
      return response;
    },
    onSuccess: (_, { clubId }) => {
      invalidateClubQueries(queryClient, clubId);
      requestClubRevalidation(clubId);
      clearFormSession();
      router.push(`${ROUTES.ADMIN_APPLICATIONS_CREATE}?step=4`);
    },
    onError: (error) => {
      const customError = error as CustomHttpError;
      if (customError.status !== 401) {
        alert(getErrorMessage(customError, '제출에 실패했습니다.'));
      }
    },
  });

  const handleCreateForm = (clubId: string, formData: QuestionStepForm) => {
    createFormMutation.mutate({ clubId, formData });
  };

  return {
    handleCreateForm,
  };
};
