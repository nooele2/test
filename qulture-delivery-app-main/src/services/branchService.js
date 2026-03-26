import api from '../utils/api';
import { ENDPOINTS } from '../utils/constants';

/**
 * Branch / location service.
 * Uses a dedicated branches endpoint when available,
 * falls back gracefully for early development.
 */

export const getBranches = () => api.get(ENDPOINTS.BRANCHES);

export const getBranchById = (branchId) => api.get(`${ENDPOINTS.BRANCHES}/${branchId}`);

export const getNearbyBranches = (lat, lng) =>
  api.get(ENDPOINTS.BRANCHES, { params: { lat, lng } });
