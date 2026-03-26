import api from '../utils/api';
import { ENDPOINTS } from '../utils/constants';

export const getRewards = () => api.get(ENDPOINTS.REWARDS);

export const redeemReward = (rewardId) =>
  api.post(ENDPOINTS.REWARDS_REDEEM, { reward_id: rewardId });
