<template>
  <div class="comment-section-wrapper">
    <ul
      v-if="currentCardId && comments.length > 0"
      ref="commentsContainer"
      class="comments-section"
    >
      <li
        v-for="comment in comments"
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
    <div v-else class="no-comments">No comments</div>

    <div class="comment-form">
      <form @submit.prevent="handleCommentSubmit">
        <div class="input-wrapper">
          <textarea
            ref="textareaRef"
            v-model="newComment"
            class="comment-input"
            placeholder="Leave a comment..."
            rows="1"
            @input="autoGrow"
            @keydown.enter.prevent="handleKeyDown"
          ></textarea>
          <button
            type="button"
            class="emoji-button"
            @click="showEmojiPicker = true"
          >
            <span>🙂</span>
          </button>
        </div>
        <button type="submit" class="submit-button">
          <span class="fa-solid fa-paper-plane fa-sm"></span>
        </button>
      </form>

      <Transition>
        <ChatEmojiPicker
          v-if="showEmojiPicker"
          class="emoji-picker"
          @on-select-emoji="onSelectEmoji"
        />
      </Transition>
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

const comments = ref([]);
const newComment = ref('');
const showEmojiPicker = ref(false);
const { $firestore } = useNuxtApp();
const { user } = useAuth();

const textareaRef = ref<HTMLTextAreaElement | null>(null);
const commentsContainer = ref(null);

const onSelectEmoji = (emoji: string) => {
  newComment.value += emoji;
  showEmojiPicker.value = false;
  nextTick(() => {
    autoGrow();
  });
};

const autoGrow = () => {
  if (textareaRef.value) {
    textareaRef.value.style.height = 'auto';
    textareaRef.value.style.height = `${textareaRef.value.scrollHeight}px`;
  }
};

const handleKeyDown = (e: KeyboardEvent) => {
  if (e.shiftKey) return;
  handleCommentSubmit();
};

const handleCommentSubmit = () => {
  const trimmedComment = newComment.value.trim();
  if (!trimmedComment) return;

  const comment = {
    createdAt: Date.now(),
    comment: trimmedComment,
    userName: user.value.displayName,
    userImg: user.value.photoURL,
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

  newComment.value = '';
  textareaRef.value!.style.height = 'auto';
};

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

watch(comments, () => {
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
$transition-duration: 0.3s;

.comments-section {
  list-style: none;
  padding: 0;
  margin: $spacing 0;
  max-width: 800px;
  overflow-y: auto;
  flex: 1; // Add this to take available space
  scrollbar-width: none; /* Firefox */
  -ms-overflow-style: none; /* IE and Edge */
  &::-webkit-scrollbar {
    display: none; /* Chrome, Safari and Opera */
  }
}

.comment-section-wrapper {
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden; // Add this to prevent double scrollbars
}

.no-comments {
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
  flex-direction: column;
  min-height: 30px;
  background-color: var(--color-white);
  border-top: 1px solid var(--color-gray-light);
  margin-top: auto;
  padding: 10px 0 0 0;

  form {
    display: flex;
    gap: 8px;
    width: 100%;
  }

  .input-wrapper {
    position: relative;
    flex: 1;
    display: flex;
    align-items: flex-end;
  }

  textarea {
    width: 100%;
    min-height: 35px;
    max-height: 150px;
    padding: 8px 40px 8px 12px;
    border: 1px solid var(--color-gray);
    border-radius: 10px;
    resize: none;
    line-height: 1.5;
    font-size: 14px;
    scrollbar-width: none;
    -ms-overflow-style: none;

    &::-webkit-scrollbar {
      display: none;
    }
  }

  .emoji-button {
    position: absolute;
    right: 4px;
    bottom: 4px;
    width: 28px;
    height: 28px;
    padding: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    background: transparent;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    transition: background-color 0.2s;

    &:hover {
      background-color: var(--color-gray-light);
    }
  }

  .submit-button {
    display: flex;
    justify-content: center;
    align-items: center;
    border: 1px solid var(--color-gray);
    border-radius: 10px;
    width: 35px;
    height: 35px;
    background-color: transparent;
    transition: background-color 0.2s;

    &:hover {
      background-color: var(--color-gray-light);
    }
  }
}

.emoji-picker {
  position: absolute;
  bottom: 100%;
  right: 0;
  margin-bottom: 8px;
  z-index: 10;
  background-color: var(--color-white);
  border: 1px solid var(--color-gray-light);
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}
</style>
