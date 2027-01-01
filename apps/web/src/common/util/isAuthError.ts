import { CustomHttpError } from '@/common/apis/apiClient';
import { HTTP_STATUS } from '@/common/constants/httpStatus';

/** 로그인이 필요하거나 권한이 없어 거절된 응답인지 확인한다. */
export const isAuthError = (error: unknown) =>
  error instanceof CustomHttpError &&
  (error.status === HTTP_STATUS.UNAUTHORIZED || error.status === HTTP_STATUS.FORBIDDEN);
