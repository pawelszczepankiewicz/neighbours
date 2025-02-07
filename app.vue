<template>
  <div>
    <NuxtRouteAnnouncer />
    <AppLoader />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script lang="ts" setup>
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const myFavourites = useState('myFavourites', () => []);

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const testNeightbours = useState('testNeightbours', () => [
  {
    offerId: 1,
    title: 'Come grab a juice with me',
    description: 'I need a jucie! I have a jucie!',
    userId: 1,
    userName: 'John Doe',
    location: {
      address: {
        city: 'Zabrze',
      },
      lat: '50.3036116',
      lon: '18.78436452',
    },
    userRating: 4,
    userImg: '',
    comments: [
      {
        commentId: 1,
        comment: 'Great article! Very informative.',
        userId: 1,
        userName: 'John Doe',
        userImg: 'https://randomuser.me/api/portraits/men/1.jpg',
      },
      {
        commentId: 2,
        comment: 'I disagree with point #3, but overall good analysis.',
        userId: 2,
        userName: 'Sarah Smith',
        userImg: 'https://randomuser.me/api/portraits/women/2.jpg',
      },
      {
        commentId: 3,
        comment: 'Looking forward to the next part of this series!',
        userId: 3,
        userName: 'Mike Johnson',
        userImg: 'https://randomuser.me/api/portraits/men/3.jpg',
      },
      {
        commentId: 4,
        comment: 'Could you elaborate more on the technical aspects?',
        userId: 4,
        userName: 'Emma Wilson',
        userImg: 'https://randomuser.me/api/portraits/women/4.jpg',
      },
      {
        commentId: 5,
        comment: 'This helped me solve my problem, thanks!',
        userId: 5,
        userName: 'David Brown',
        userImg: 'https://randomuser.me/api/portraits/men/5.jpg',
      },
      {
        commentId: 6,
        comment: 'Interesting perspective, never thought about it this way.',
        userId: 6,
        userName: 'Lisa Anderson',
        userImg: 'https://randomuser.me/api/portraits/women/6.jpg',
      },
      {
        commentId: 7,
        comment: 'The examples really helped clarify the concepts.',
        userId: 7,
        userName: 'Robert Taylor',
        userImg: 'https://randomuser.me/api/portraits/men/7.jpg',
      },
      {
        commentId: 8,
        comment: 'Would love to see more content like this!',
        userId: 8,
        userName: 'Amy Martinez',
        userImg: 'https://randomuser.me/api/portraits/women/8.jpg',
      },
      {
        commentId: 9,
        comment: 'Very well structured and easy to follow.',
        userId: 9,
        userName: 'Chris Wilson',
        userImg: 'https://randomuser.me/api/portraits/men/9.jpg',
      },
      {
        commentId: 10,
        comment: 'This is exactly what I was looking for.',
        userId: 10,
        userName: 'Jennifer Lee',
        userImg: 'https://randomuser.me/api/portraits/women/10.jpg',
      },
    ],
  },
  {
    offerId: 2,
    title: 'Looking for a gym buddy',
    description: 'Want to start working out but need motivation',
    userId: 2,
    userName: 'Emma Wilson',
    location: {
      address: {
        city: 'Zabrze',
      },
      lat: '50.3124567',
      lon: '18.7856432',
    },
    userRating: 4.5,
    userImg: '',
  },
  {
    offerId: 3,
    title: 'Chess partner needed',
    description: 'Weekly chess matches and strategy discussions',
    userId: 3,
    userName: 'Michael Chen',
    location: {
      address: {
        city: 'Zabrze',
      },
      lat: '50.3089234',
      lon: '18.7923456',
    },
    userRating: 5,
    userImg: '',
  },
  {
    offerId: 4,
    title: 'Book club meetup',
    description: 'Monthly book discussions over coffee',
    userId: 4,
    userName: 'Sarah Miller',
    location: {
      address: {
        city: 'Zabrze',
      },
      lat: '50.3045678',
      lon: '18.7867890',
    },
    userRating: 4.8,
    userImg: '',
  },
  {
    offerId: 5,
    title: 'Garden help exchange',
    description: `Help me with my garden, I'll help with yours`,
    userId: 5,
    userName: 'Peter Schmidt',
    location: {
      address: {
        city: 'Zabrze',
      },
      lat: '50.3078912',
      lon: '18.7845678',
    },
    userRating: 4.2,
    userImg: '',
  },
  {
    offerId: 6,
    title: 'Language exchange - English/Polish',
    description: 'Practice languages over coffee',
    userId: 6,
    userName: 'Anna Kowalska',
    location: {
      address: {
        city: 'Zabrze',
      },
      lat: '50.3056789',
      lon: '18.7834567',
    },
    userRating: 4.7,
    userImg: '',
  },
  {
    offerId: 7,
    title: 'Cooking class partner',
    description: `Let's learn new recipes together`,
    userId: 7,
    userName: 'David Brown',
    location: {
      address: {
        city: 'Zabrze',
      },
      lat: '50.3067890',
      lon: '18.7856789',
    },
    userRating: 4.4,
    userImg: '',
  },
  {
    offerId: 8,
    title: 'Photography walk buddy',
    description: 'Explore city and take photos together',
    userId: 8,
    userName: 'Maria Garcia',
    location: {
      address: {
        city: 'Zabrze',
      },
      lat: '50.3034567',
      lon: '18.7867890',
    },
    userRating: 4.9,
    userImg: '',
  },
  {
    offerId: 9,
    title: 'Dog walking companion',
    description: 'My dog loves company on walks',
    userId: 9,
    userName: 'Thomas Weber',
    location: {
      address: {
        city: 'Zabrze',
      },
      lat: '50.3023456',
      lon: '18.7878901',
    },
    userRating: 4.6,
    userImg: '',
  },
  {
    offerId: 10,
    title: 'Music jam session',
    description: 'Looking for fellow musicians to practice',
    userId: 10,
    userName: 'Lisa Anderson',
    location: {
      address: {
        city: 'Zabrze',
      },
      lat: '50.3012345',
      lon: '18.7889012',
    },
    userRating: 4.3,
    userImg: '',
  },
]);
</script>
