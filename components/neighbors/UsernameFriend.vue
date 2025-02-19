<template>
  <p class="username-container">
    <span class="username">{{ userName }}</span>
    <span
      v-if="card.userId !== user?.uid"
      :class="[
        'friend-icon',
        isFriendsList.includes(card.userId)
          ? 'fa-solid fa-user-check'
          : 'fa-solid fa-user-plus',
      ]"
      @click="showFriendConfirmation(card)"
    ></span>
  </p>

  <BaseModal v-model="isFriendModalOpen" title="Friend Request" set-yinset-auto>
    <div class="friend-confirmation">
      <p>
        Are you sure you want to {{ isFriend ? 'remove' : 'add' }}
        <strong>{{ userName }}</strong>
        {{ isFriend ? 'from' : 'to' }} your friends list?
      </p>
      <div class="modal-actions">
        <button class="cancel-btn" @click="isFriendModalOpen = false">
          Cancel
        </button>
        <button
          class="confirm-btn"
          :class="{ 'remove-btn': isFriend }"
          @click="confirmToggleFriend"
        >
          {{ isFriend ? 'Remove Friend' : 'Add Friend' }}
        </button>
      </div>
    </div>
  </BaseModal>
</template>

<script setup lang="ts">
import {
  getDoc,
  doc,
  setDoc,
  updateDoc,
  arrayRemove,
  arrayUnion,
} from 'firebase/firestore';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const props = defineProps({
  card: {
    type: Object,
    required: true,
  },
  userName: {
    type: String,
    default: 'Anonymous',
  },
});

const { user } = useAuth();
const { $firestore } = useNuxtApp();

const friendToToggle = ref(null);
const isFriendModalOpen = ref(false);
const isFriendsList = ref([]);
const isFriendRequestLoading = ref(false);

// Initial setup
onMounted(async () => {
  if (user.value?.uid) {
    const userDoc = await getDoc(doc($firestore, 'users', user.value.uid));
    if (userDoc.exists()) {
      isFriendsList.value = userDoc.data().friends || [];
    }
  }
});

// Friend management
const showFriendConfirmation = (neightbour) => {
  friendToToggle.value = neightbour;
  isFriendModalOpen.value = true;
};

const isFriend = computed(() => {
  if (!friendToToggle.value || !user.value?.uid) return false;
  return isFriendsList.value.includes(friendToToggle.value.userId);
});

const confirmToggleFriend = async () => {
  if (!friendToToggle.value || !user.value?.uid || isFriendRequestLoading.value)
    return;

  try {
    isFriendRequestLoading.value = true;
    const userRef = doc($firestore, 'users', user.value.uid);
    const userDoc = await getDoc(userRef);

    if (!userDoc.exists()) {
      await setDoc(userRef, {
        friends: [friendToToggle.value.userId],
      });
      isFriendsList.value = [friendToToggle.value.userId];
    } else {
      const isFriendVal = isFriend.value;
      await updateDoc(userRef, {
        friends: isFriendVal
          ? arrayRemove(friendToToggle.value.userId)
          : arrayUnion(friendToToggle.value.userId),
      });

      if (isFriendVal) {
        isFriendsList.value = isFriendsList.value.filter(
          (id) => id !== friendToToggle.value.userId
        );
      } else {
        isFriendsList.value.push(friendToToggle.value.userId);
      }
    }

    isFriendModalOpen.value = false;
    friendToToggle.value = null;
  } catch (error) {
    console.error('Error toggling friend:', error);
  } finally {
    isFriendRequestLoading.value = false;
  }
};
</script>

<style lang="scss" scoped>
.username-container {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  padding: 4px;
  border-radius: 10px;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: var(--color-gray-light);
  }

  .username {
    font-weight: 500;
  }

  .friend-icon {
    font-size: 14px;
    color: var(--color-blue);
  }
}

// Modal styles
.friend-confirmation {
  padding: 20px;
  text-align: center;

  p {
    margin-bottom: 24px;
    line-height: 1.5;
  }
}

.modal-actions {
  display: flex;
  gap: 12px;
  justify-content: center;

  button {
    width: auto;
  }

  .cancel-btn {
    background-color: transparent;
    color: var(--color-gray);

    &:hover {
      background-color: var(--color-gray-light);
    }
  }

  .confirm-btn {
    background-color: var(--color-green);

    &.remove-btn {
      background-color: var(--color-red);
    }

    &:hover {
      opacity: 0.9;
    }
  }
}
</style>
