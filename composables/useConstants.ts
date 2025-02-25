// composables/useOfferConstants.ts
import { useI18n } from 'vue-i18n';

export const useOfferConstants = () => {
  const { t } = useI18n();

  const categories = [
    {
      key: 'skillExchange',
      value: t('categories.skillExchange'),
      icon: 'fa-solid fa-arrows-rotate',
      style:
        'linear-gradient(225deg, rgba(255, 94, 98, 0.5) 0%, rgba(255, 153, 102, 0) 30%, rgba(255, 153, 102, 0) 100%)',
    },
    {
      key: 'communitySupport',
      value: t('categories.communitySupport'),
      icon: 'fa-solid fa-hands-holding-circle',
      style:
        'linear-gradient(225deg, rgba(47, 128, 237, 0.5) 0%, rgba(86, 204, 242, 0) 30%, rgba(86, 204, 242, 0) 100%)',
    },
    {
      key: 'socialActivities',
      value: t('categories.socialActivities'),
      icon: 'fa-solid fa-users',
      style:
        'linear-gradient(225deg, rgba(196, 113, 245,  0.5) 0%, rgba(250, 113, 205, 0) 30%, rgba(250, 113, 205, 0) 100%)',
    },
    {
      key: 'educationMentoring',
      value: t('categories.educationMentoring'),
      icon: 'fa-solid fa-graduation-cap',
      style:
        'linear-gradient(225deg, rgba(67, 233, 123,  0.5) 0%, rgba(56, 249, 215, 0) 30%, rgba(56, 249, 215, 0) 100%)',
    },
    {
      key: 'healthWellness',
      value: t('categories.healthWellness'),
      icon: 'fa-solid fa-heart-pulse',
      style:
        'linear-gradient(225deg, rgba(250, 112, 154,  0.5) 0%, rgba(254, 225, 64, 0) 30%, rgba(254, 225, 64, 0) 100%)',
    },
    {
      key: 'creativeCollaboration',
      value: t('categories.creativeCollaboration'),
      icon: 'fa-solid fa-paintbrush',
      style:
        'linear-gradient(225deg, rgba(255, 0, 153,  0.5) 0%, rgba(255, 107, 107, 0) 30%, rgba(255, 107, 107, 0) 100%)',
    },
    {
      key: 'sportsRecreation',
      value: t('categories.sportsRecreation'),
      icon: 'fa-solid fa-baseball',
      style:
        'linear-gradient(225deg, rgba(79, 172, 254,  0.5) 0%, rgba(0, 242, 254, 0) 30%, rgba(0, 242, 254, 0) 100%)',
    },
    {
      key: 'professionalNetworking',
      value: t('categories.professionalNetworking'),
      icon: 'fa-solid fa-briefcase',
      style:
        'linear-gradient(225deg, rgba(118, 75, 162,  0.5) 0%, rgba(102, 126, 234, 0) 30%, rgba(102, 126, 234, 0) 100%)',
    },
    {
      key: 'culturalExchange',
      value: t('categories.culturalExchange'),
      icon: 'fa-solid fa-earth-americas',
      style:
        'linear-gradient(225deg, rgba(255, 154, 158,  0.5) 0%, rgba(250, 208, 196, 0) 30%, rgba(250, 208, 196, 0) 100%)',
    },
    {
      key: 'volunteerOpportunities',
      value: t('categories.volunteerOpportunities'),
      icon: 'fa-solid fa-hand-holding-heart',
      style:
        'linear-gradient(225deg, rgba(161, 140, 209,  0.5) 0%, rgba(251, 194, 235, 0) 30%, rgba(251, 194, 235, 0) 100%)',
    },

    // New categories
    {
      key: 'beerAndChill',
      value: t('categories.beerAndChill'),
      icon: 'fa-solid fa-beer-mug-empty',
      style:
        'linear-gradient(225deg, rgba(255, 153, 102, 0.5) 0%, rgba(255, 153, 102, 0) 30%, rgba(255, 153, 102, 0) 100%)',
    },
    {
      key: 'foodieGatherings',
      value: t('categories.foodieGatherings'),
      icon: 'fa-solid fa-utensils',
      style:
        'linear-gradient(225deg, rgba(250, 112, 154, 0.5) 0%, rgba(254, 225, 64, 0) 30%, rgba(254, 225, 64, 0) 100%)',
    },
    {
      key: 'coffeeChat',
      value: t('categories.coffeeChat'),
      icon: 'fa-solid fa-mug-hot',
      style:
        'linear-gradient(225deg, rgba(79, 172, 254, 0.5) 0%, rgba(0, 242, 254, 0) 30%, rgba(0, 242, 254, 0) 100%)',
    },
    {
      key: 'boardGameNight',
      value: t('categories.boardGameNight'),
      icon: 'fa-solid fa-dice',
      style:
        'linear-gradient(225deg, rgba(196, 113, 245, 0.5) 0%, rgba(250, 113, 205, 0) 30%, rgba(250, 113, 205, 0) 100%)',
    },
    {
      key: 'sportWatching',
      value: t('categories.sportWatching'),
      icon: 'fa-solid fa-football',
      style:
        'linear-gradient(225deg, rgba(67, 233, 123, 0.5) 0%, rgba(56, 249, 215, 0) 30%, rgba(56, 249, 215, 0) 100%)',
    },
    {
      key: 'nightOutDancing',
      value: t('categories.nightOutDancing'),
      icon: 'fa-solid fa-music',
      style:
        'linear-gradient(225deg, rgba(255, 0, 153, 0.5) 0%, rgba(255, 107, 107, 0) 30%, rgba(255, 107, 107, 0) 100%)',
    },
    {
      key: 'cookingTogether',
      value: t('categories.cookingTogether'),
      icon: 'fa-solid fa-kitchen-set',
      style:
        'linear-gradient(225deg, rgba(118, 75, 162, 0.5) 0%, rgba(102, 126, 234, 0) 30%, rgba(102, 126, 234, 0) 100%)',
    },
    {
      key: 'wineAndCheese',
      value: t('categories.wineAndCheese'),
      icon: 'fa-solid fa-wine-glass',
      style:
        'linear-gradient(225deg, rgba(255, 154, 158, 0.5) 0%, rgba(250, 208, 196, 0) 30%, rgba(250, 208, 196, 0) 100%)',
    },
    {
      key: 'hikingAdventures',
      value: t('categories.hikingAdventures'),
      icon: 'fa-solid fa-mountain',
      style:
        'linear-gradient(225deg, rgba(47, 128, 237, 0.5) 0%, rgba(86, 204, 242, 0) 30%, rgba(86, 204, 242, 0) 100%)',
    },
    {
      key: 'outdoorSports',
      value: t('categories.outdoorSports'),
      icon: 'fa-solid fa-person-running',
      style:
        'linear-gradient(225deg, rgba(161, 140, 209, 0.5) 0%, rgba(251, 194, 235, 0) 30%, rgba(251, 194, 235, 0) 100%)',
    },
    {
      key: 'runningClub',
      value: t('categories.runningClub'),
      icon: 'fa-solid fa-person-running',
      style:
        'linear-gradient(225deg, rgba(255, 94, 98, 0.5) 0%, rgba(255, 153, 102, 0) 30%, rgba(255, 153, 102, 0) 100%)',
    },
    {
      key: 'volleyballMatch',
      value: t('categories.volleyballMatch'),
      icon: 'fa-solid fa-volleyball',
      style:
        'linear-gradient(225deg, rgba(255, 154, 158, 0.5) 0%, rgba(250, 208, 196, 0) 30%, rgba(250, 208, 196, 0) 100%)',
    },
    {
      key: 'picnicInThePark',
      value: t('categories.picnicInThePark'),
      icon: 'fa-solid fa-tree',
      style:
        'linear-gradient(225deg, rgba(67, 233, 123, 0.5) 0%, rgba(56, 249, 215, 0) 30%, rgba(56, 249, 215, 0) 100%)',
    },
    {
      key: 'networkingDrinks',
      value: t('categories.networkingDrinks'),
      icon: 'fa-solid fa-martini-glass',
      style:
        'linear-gradient(225deg, rgba(118, 75, 162, 0.5) 0%, rgba(102, 126, 234, 0) 30%, rgba(102, 126, 234, 0) 100%)',
    },
    {
      key: 'movieNight',
      value: t('categories.movieNight'),
      icon: 'fa-solid fa-film',
      style:
        'linear-gradient(225deg, rgba(79, 172, 254, 0.5) 0%, rgba(0, 242, 254, 0) 30%, rgba(0, 242, 254, 0) 100%)',
    },
    {
      key: 'streetFoodTour',
      value: t('categories.streetFoodTour'),
      icon: 'fa-solid fa-burger',
      style:
        'linear-gradient(225deg, rgba(250, 112, 154, 0.5) 0%, rgba(254, 225, 64, 0) 30%, rgba(254, 225, 64, 0) 100%)',
    },
    {
      key: 'guitarJam',
      value: t('categories.guitarJam'),
      icon: 'fa-solid fa-guitar',
      style:
        'linear-gradient(225deg, rgba(255, 0, 153, 0.5) 0%, rgba(255, 107, 107, 0) 30%, rgba(255, 107, 107, 0) 100%)',
    },
    {
      key: 'photographyWalk',
      value: t('categories.photographyWalk'),
      icon: 'fa-solid fa-camera',
      style:
        'linear-gradient(225deg, rgba(196, 113, 245, 0.5) 0%, rgba(250, 113, 205, 0) 30%, rgba(250, 113, 205, 0) 100%)',
    },
    {
      key: 'comedyNight',
      value: t('categories.comedyNight'),
      icon: 'fa-solid fa-face-laugh-squint',
      style:
        'linear-gradient(225deg, rgba(47, 128, 237, 0.5) 0%, rgba(86, 204, 242, 0) 30%, rgba(86, 204, 242, 0) 100%)',
    },
    {
      key: 'techMeetup',
      value: t('categories.techMeetup'),
      icon: 'fa-solid fa-laptop-code',
      style:
        'linear-gradient(225deg, rgba(161, 140, 209, 0.5) 0%, rgba(251, 194, 235, 0) 30%, rgba(251, 194, 235, 0) 100%)',
    },
  ];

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

  const radiusOptions = [
    { value: 1, label: t('radius.options.1') },
    { value: 5, label: t('radius.options.5') },
    { value: 10, label: t('radius.options.10') },
    { value: 20, label: t('radius.options.20') },
    { value: 50, label: t('radius.options.50') },
    { value: 100, label: t('radius.options.100') },
    { value: 200, label: t('radius.options.200') },
    { value: 400, label: t('radius.options.400') },
    { value: Infinity, label: t('radius.options.infinity') },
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
    radiusOptions,
  };
};
