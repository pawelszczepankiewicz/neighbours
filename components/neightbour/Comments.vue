<template>
  <div class="comment-section-wrapper">
    <ul
      v-if="currentCardId && curretnCardComments.length > 0"
      class="comments-section"
    >
      <li
        v-for="comment in curretnCardComments"
        :key="comment.commentId"
        class="comment-item"
      >
        <div class="comment-avatar">
          <img :src="comment.userImg" :alt="`${comment.userName}'s avatar`" />
          <div class="comment-author">{{ comment.userName }}</div>
        </div>
        <div class="comment-body">
          <p class="comment-text">{{ comment.comment }}</p>
        </div>
      </li>
    </ul>
    <div v-else>No comments</div>
    <div class="comment-form">
      <form @submit.prevent="handleCommentSubmit">
        <input
          v-model="newComment"
          type="text"
          class="comment-input"
          placeholder="Leave a comment..."
        />
        <button type="submit" class="comment-submit">
          <span class="fa-solid fa-paper-plane fa-sm"></span>
        </button>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  doc,
  updateDoc,
  collection,
  setDoc,
  onSnapshot,
} from 'firebase/firestore';

const props = defineProps({
  currentCard: {
    type: Object,
    required: true,
  },
  currentCardId: {
    type: String,
    required: true,
  },
});

const curretnCardComments = ref([]);
const newComment = ref('');
const { $firestore } = useNuxtApp();
const { user } = useAuth();

watchEffect((onInvalidate) => {
  if (props.currentCardId) {
    const commentsRef = doc($firestore, 'comments', props.currentCardId);

    const unsubscribe = onSnapshot(commentsRef, (doc) => {
      const data = doc.data();
      curretnCardComments.value = data?.comments || [];
    });

    onInvalidate(() => unsubscribe());
  }
});

const handleCommentSubmit = () => {
  if (newComment.value.trim() !== '') {
    const comment: OfferComment = {
      createdAt: Date.now(),
      comment: newComment.value,
      userName: user.value.displayName,
      userImg: user.value.photoURL,
    };

    const commentsRef = collection($firestore, 'comments');
    const offerCommentsRef = doc(commentsRef, props.currentCardId);
    const existingComments = curretnCardComments.value;

    updateDoc(
      offerCommentsRef,
      {
        comments: [...existingComments, comment],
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

    newComment.value = '';
  }
};
</script>

<style lang="scss" scoped>
$avatar-size: 1.5rem;
$border-radius: 0.5rem;
$spacing: 0.5rem;
$transition-duration: 0.3s;

.comment-section-wrapper {
  position: relative;
}

.comments-section {
  list-style: none;
  padding: 0;
  margin: $spacing 0;
  max-width: 800px;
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

    .comment-author {
      color: var(--color-gray);
    }
  }

  .comment-body {
    flex-grow: 1;
    min-width: 0; // Prevents text overflow

    .comment-text {
      margin: 0;
      color: var(--color-black);
      word-wrap: break-word;
      font-size: 14px;
    }
  }
}

.comment-form {
  position: sticky;
  inset: auto 0 10px 0;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 30px;
  background-color: var(--color-white);
  border: 1px solid var(--color-gray-light);
  border-radius: 10px;

  form {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 5px;
    margin: 10px 0;
  }

  input {
    box-sizing: border-box;
    width: 100%;
    height: 30px;
    border: 1px solid var(--color-gray);
    padding: 5px 10px;
    border-radius: 10px;
    flex-grow: 1;
  }

  button {
    border: 1px solid var(--color-gray);
    border-radius: 10px;
    width: 35px;
    height: 30px;
    background-color: transparent;
  }
}
</style>
