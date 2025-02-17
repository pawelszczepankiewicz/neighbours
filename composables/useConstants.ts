// composables/useOfferConstants.ts
import { useI18n } from 'vue-i18n';

export type CategoryKey =
  | 'skillExchange'
  | 'communitySupport'
  | 'socialActivities'
  | 'educationMentoring'
  | 'healthWellness'
  | 'creativeCollaboration'
  | 'sportsRecreation'
  | 'professionalNetworking'
  | 'culturalExchange'
  | 'volunteerOpportunities';

export const useOfferConstants = () => {
  const { t } = useI18n();

  const categoryKeys: CategoryKey[] = [
    'skillExchange',
    'communitySupport',
    'socialActivities',
    'educationMentoring',
    'healthWellness',
    'creativeCollaboration',
    'sportsRecreation',
    'professionalNetworking',
    'culturalExchange',
    'volunteerOpportunities',
  ];

  const categories = categoryKeys.map((key) => ({
    key,
    value: t(`categories.${key}`),
  }));

  const formatDuration = (value: number) => {
    if (value >= 24) {
      const days = value / 24;
      return t('time.days', days);
    }
    return t('time.hours', value);
  };

  const durations = [
    { label: formatDuration(1), value: 1 },
    { label: formatDuration(2), value: 2 },
    { label: formatDuration(3), value: 3 },
    { label: formatDuration(4), value: 4 },
    { label: formatDuration(5), value: 5 },
    { label: formatDuration(6), value: 6 },
    { label: formatDuration(7), value: 7 },
    { label: formatDuration(8), value: 8 },
    { label: formatDuration(9), value: 9 },
    { label: formatDuration(10), value: 10 },
    { label: formatDuration(11), value: 11 },
    { label: formatDuration(12), value: 12 },
    { label: formatDuration(24), value: 24 },
    { label: formatDuration(72), value: 72 },
    { label: formatDuration(168), value: 168 },
  ];

  const formatParticipants = (value: number) => {
    return t('participants.count', value);
  };

  const participants = [
    { label: formatParticipants(1), value: 1 },
    { label: formatParticipants(2), value: 2 },
    { label: formatParticipants(3), value: 3 },
    { label: formatParticipants(4), value: 4 },
    { label: formatParticipants(5), value: 5 },
    { label: formatParticipants(6), value: 6 },
    { label: formatParticipants(7), value: 7 },
    { label: formatParticipants(8), value: 8 },
    { label: formatParticipants(9), value: 9 },
    { label: formatParticipants(10), value: 10 },
    { label: formatParticipants(20), value: 20 },
    { label: formatParticipants(30), value: 30 },
    { label: formatParticipants(50), value: 50 },
    { label: formatParticipants(75), value: 75 },
    { label: formatParticipants(100), value: 100 },
  ];

  // Helper function to get duration label from value
  const getDurationLabel = (value: number) => {
    return formatDuration(value);
  };

  // Helper function to get participants label from value
  const getParticipantsLabel = (value: number) => {
    return formatParticipants(value);
  };

  // Helper function to get category label from key
  const getCategoryLabel = (key: CategoryKey) => {
    return t(`categories.${key}`);
  };

  return {
    categories,
    durations,
    participants,
    getDurationLabel,
    getParticipantsLabel,
    getCategoryLabel,
  };
};
