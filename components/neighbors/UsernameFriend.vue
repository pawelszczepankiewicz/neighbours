<template>
  <p class="username-container">
    <span
      class="username"
      @click="$router.push(localePath(`/user/${card.userId}`))"
      >{{ userName || $t('friends.defaultName') }}</span
    >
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

  <BaseModal
    v-model="isFriendModalOpen"
    :title="$t('friends.modals.request.title')"
    set-yinset-auto
  >
    <div class="friend-confirmation">
      <p
        v-html="
          $t(
            isFriend
              ? 'friends.modals.request.confirmRemove'
              : 'friends.modals.request.confirmAdd',
            { name: userName || $t('friends.defaultName') }
          )
        "
      ></p>
      <div class="modal-actions">
        <button class="cancel-btn" @click="isFriendModalOpen = false">
          {{ $t('friends.modals.request.buttons.cancel') }}
        </button>
        <button
          class="confirm-btn"
          :class="{ 'remove-btn': isFriend }"
          @click="confirmToggleFriend"
        >
          {{
            $t(
              isFriend
                ? 'friends.modals.request.buttons.remove'
                : 'friends.modals.request.buttons.add'
            )
          }}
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
const { t } = useI18n();
const { showToast } = useToast();
const localePath = useLocalePath();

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
    showToast(t('friends.error'), 'error');
    messageLogger('Error toggling friend:', error);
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
  max-width: calc(100% - 40px);

  &:hover {
    background-color: var(--color-gray-light);
  }

  .username {
    font-weight: 500;
    text-overflow: ellipsis;
    word-break: break-all;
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
