<template>
  <div class="comment-section-wrapper">
    <ul
      v-if="currentCardId && comments.length > 0"
      ref="commentsContainer"
      class="comments-section"
    >
      <li
        v-for="comment in commentsWithProfiles"
        :key="comment.commentId"
        class="comment-item"
      >
        <div class="comment-avatar">
          <img
            v-if="comment.userProfile?.photoURL"
            :src="comment.userProfile?.photoURL"
            :alt="`${comment.userProfile?.userName}'s avatar`"
          />
          <span v-else class="defult-img fa-regular fa-user fa-xs"></span>
          <div class="comment-author">
            {{ comment.userProfile?.userName || 'Anonymous' }}
          </div>
        </div>
        <div class="comment-body">
          <p class="comment-text">{{ comment.comment }}</p>
        </div>
      </li>
    </ul>
    <div v-else class="no-comments">No comments</div>
    <InputForm
      :placeholder="$t('chat.input.placeholder')"
      @submit="submitComment"
    />
  </div>
</template>

<script setup lang="ts">
import {
  doc,
  updateDoc,
  collection,
  setDoc,
  onSnapshot,
  getDoc,
} from 'firebase/firestore';

interface Comment {
  createdAt: number;
  comment: string;
  userId: string;
  userProfile?: {
    userName: string;
    photoURL: string | null;
  };
}

const props = defineProps({
  currentCardId: {
    type: String,
    required: true,
  },
});

const { $firestore } = useNuxtApp();
const { user } = useAuth();

const comments = ref<Comment[]>([]);
const userProfiles = ref(new Map());
const commentsContainer = ref(null);

const fetchUserProfile = async (userId: string) => {
  if (userProfiles.value.has(userId)) {
    return userProfiles.value.get(userId);
  }

  try {
    const profileDoc = await getDoc(doc($firestore, 'userProfiles', userId));
    if (profileDoc.exists()) {
      const profileData = {
        userName: profileDoc.data().userName || 'Anonymous',
        photoURL: profileDoc.data().photoURL || null,
      };
      userProfiles.value.set(userId, profileData);
      return profileData;
    }
  } catch (error) {
    console.error('Error fetching user profile:', error);
  }
  return null;
};

const commentsWithProfiles = computed(() => {
  return comments.value.map((comment) => ({
    ...comment,
    userProfile: userProfiles.value.get(comment.userId) || {
      userName: 'Anonymous',
      photoURL: null,
    },
  }));
});

const submitComment = (commentText: string) => {
  const comment = {
    createdAt: Date.now(),
    comment: commentText,
    userId: user.value.uid,
  };

  const commentsRef = collection($firestore, 'comments');
  const offerCommentsRef = doc(commentsRef, props.currentCardId);

  updateDoc(
    offerCommentsRef,
    {
      comments: [...comments.value, comment],
    },
    { merge: true }
  ).catch((error) => {
    if (error.code === 'not-found') {
      setDoc(
        offerCommentsRef,
        {
          comments: [comment],
        },
        { merge: true }
      );
    }
  });
};

// Watch for comments changes and fetch profiles
watch(
  comments,
  async (newComments) => {
    // Fetch profiles for all unique user IDs
    const uniqueUserIds = [
      ...new Set(newComments.map((comment) => comment.userId)),
    ];
    await Promise.all(uniqueUserIds.map(fetchUserProfile));
  },
  { immediate: true }
);

watchEffect((onInvalidate) => {
  if (props.currentCardId) {
    const unsubscribe = onSnapshot(
      doc($firestore, 'comments', props.currentCardId),
      (doc) => {
        comments.value = doc.data()?.comments || [];
      }
    );

    onInvalidate(() => unsubscribe());
  }
});

watch(commentsWithProfiles, () => {
  nextTick(() => {
    if (commentsContainer.value) {
      commentsContainer.value.scrollTop = commentsContainer.value.scrollHeight;
    }
  });
});

onMounted(() => {
  if (commentsContainer.value) {
    commentsContainer.value.scrollTop = commentsContainer.value.scrollHeight;
  }
});
</script>

<style lang="scss" scoped>
$avatar-size: 1.5rem;
$border-radius: 0.5rem;
$spacing: 0.5rem;

.comments-section {
  list-style: none;
  padding: 0;
  margin: $spacing 0;
  max-width: 800px;
  overflow-y: auto;
  flex: 1;
  scrollbar-width: none;
  -ms-overflow-style: none;
  &::-webkit-scrollbar {
    display: none;
  }
}

.comment-section-wrapper {
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.no-comments {
  list-style: none;
  padding: 0;
  margin: $spacing 0;
  max-width: 800px;
  overflow-y: auto;
  flex: 1;
  scrollbar-width: none;
  -ms-overflow-style: none;
  &::-webkit-scrollbar {
    display: none;
  }
  text-align: center;
  font-style: italic;
  color: var(--color-gray);
}

.comment-item {
  display: flex;
  flex-direction: column;
  gap: $spacing;
  padding: $spacing;
  margin-bottom: $spacing;
  border-radius: $border-radius;
  border: 1px solid var(--color-gray-light);

  .comment-avatar {
    display: flex;
    gap: $spacing;
    align-items: center;

    img {
      width: $avatar-size;
      height: $avatar-size;
      border-radius: 50%;
      object-fit: cover;
      border: 1px solid var(--color-gray-light);
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .defult-img {
      width: $avatar-size;
      height: $avatar-size;
      display: flex;
      justify-content: center;
      align-items: center;
      border-radius: 50%;
      border: 1px solid var(--color-gray-light);
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .comment-author {
      color: var(--color-gray);
    }
  }

  .comment-body {
    flex-grow: 1;
    min-width: 0;

    .comment-text {
      margin: 0;
      color: var(--color-black);
      word-wrap: break-word;
      font-size: 14px;
    }
  }
}
</style>
