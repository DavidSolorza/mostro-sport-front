import { httpClient } from '../../../core/http/httpClient';
import { HttpError } from '../../../core/errors/HttpError';
import { CreateProfileDTO, ProfileResponseDTO, UpdateProfileDTO } from '../domain/profileModels';

export const profileApiService = {
  async getProfile(userId: number): Promise<ProfileResponseDTO | null> {
    try {
      return await httpClient.get<ProfileResponseDTO>(`/users/${userId}/profile`);
    } catch (error) {
      if (error instanceof HttpError && error.status === 404) {
        return null;
      }
      throw error;
    }
  },

  async saveProfile(
    userId: number,
    data: CreateProfileDTO | UpdateProfileDTO,
    profileExists: boolean
  ): Promise<ProfileResponseDTO> {
    if (profileExists) {
      return httpClient.put<ProfileResponseDTO>(`/users/${userId}/profile`, data);
    }
    return httpClient.post<ProfileResponseDTO>(`/users/${userId}/profile`, data);
  },
};

