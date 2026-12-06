import { beforeEach, describe, expect, it, vi } from 'vitest';
import { HttpError } from '../../../core/errors/HttpError';
import { profileApiService } from './profileService';

const { get, post, put } = vi.hoisted(() => ({
  get: vi.fn(),
  post: vi.fn(),
  put: vi.fn(),
}));

vi.mock('../../../core/http/httpClient', () => ({
  httpClient: { get, post, put },
}));

describe('profileApiService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('creates a profile when none exists', async () => {
    const data = { phone: '12345678', birthDate: '2000-01-01', photoUrl: '' };
    post.mockResolvedValue({ id: 1, ...data });

    await profileApiService.saveProfile(42, data, false);

    expect(post).toHaveBeenCalledWith('/users/42/profile', data);
    expect(put).not.toHaveBeenCalled();
  });

  it('updates the profile when one exists', async () => {
    const data = { phone: '12345678', birthDate: '2000-01-01', photoUrl: '' };
    put.mockResolvedValue({ id: 1, ...data });

    await profileApiService.saveProfile(42, data, true);

    expect(put).toHaveBeenCalledWith('/users/42/profile', data);
    expect(post).not.toHaveBeenCalled();
  });

  it('returns null only when the profile endpoint reports not found', async () => {
    get.mockRejectedValue(new HttpError(404, 'Profile not found'));

    await expect(profileApiService.getProfile(42)).resolves.toBeNull();
  });

  it('propagates other profile lookup errors', async () => {
    const error = new HttpError(500, 'Server error');
    get.mockRejectedValue(error);

    await expect(profileApiService.getProfile(42)).rejects.toBe(error);
  });
});
