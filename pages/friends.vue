<template>
  <div class="friends-container">
    <div class="friends-header">
      <h2>{{ $t('friends.title') }}</h2>
      <div class="search-box">
        <input
          v-model="searchQuery"
          type="text"
          :placeholder="$t('friends.search.placeholder')"
          class="search-input"
        />
        <span class="fa-solid fa-search search-icon"></span>
      </div>
    </div>

    <div v-if="isLoading" class="friends-loading">
      <span class="fa-solid fa-circle-notch fa-spin"></span>
      {{ $t('friends.loading') }}
    </div>

    <div v-else-if="!friendsList.length" class="friends-empty">
      <span class="fa-regular fa-user-circle empty-icon"></span>
      <p>{{ $t('friends.empty.message') }}</p>
      <button class="find-friends-btn" @click="navigateToSearch">
        {{ $t('friends.empty.button') }}
      </button>
    </div>

    <div v-else class="friends-list">
      <div
        v-for="friend in filteredFriends"
        :key="friend.uid"
        class="friend-card"
      >
        <div class="friend-info">
          <div class="friend-avatar">
            <NeighborsImage
              v-if="friend.photoURL"
              :user-photo="friend.photoURL"
            />
            <span v-else class="fa-regular fa-user"></span>
          </div>
          <div
            class="friend-details"
            @click="$router.push(localePath(`/user/${friend.uid}`))"
          >
            <h4 class="friend-name">
              {{ friend.userName || $t('friends.notifications.defaultName') }}
            </h4>
          </div>
        </div>

        <div class="friend-actions">
          <button class="action-btn message-btn" @click="startChat(friend)">
            <span class="fa-regular fa-comment"></span>
            {{ $t('friends.actions.message') }}
          </button>
          <button
            class="action-btn remove-btn"
            @click="showRemoveConfirmation(friend)"
          >
            <span class="fa-solid fa-user-minus"></span>
            {{ $t('friends.actions.remove') }}
          </button>
        </div>
      </div>
    </div>

    <BaseModal
      v-model="isRemoveModalOpen"
      :title="$t('friends.modal.remove.title')"
      set-yinset-auto
    >
      <div class="remove-confirmation">
        <p
          v-html="
            $t('friends.modal.remove.confirmation', {
              name:
                friendToRemove?.userName ||
                $t('friends.notifications.defaultName'),
            })
          "
        ></p>
        <div class="modal-actions">
          <button class="cancel-btn" @click="isRemoveModalOpen = false">
            {{ $t('friends.modal.remove.buttons.cancel') }}
          </button>
          <button class="confirm-btn" @click="confirmRemoveFriend">
            {{ $t('friends.modal.remove.buttons.confirm') }}
          </button>
        </div>
      </div>
    </BaseModal>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue';
import { doc, getDoc, updateDoc, arrayRemove } from 'firebase/firestore';

const { $firestore } = useNuxtApp();
const { user } = useAuth();
const router = useRouter();
const receiverId = useState('receiverId');
const { showChatModal } = useUi();
const localePath = useLocalePath();
const { showToast } = useToast();

const isLoading = ref(true);
const friendsList = ref([]);
const searchQuery = ref('');
const friendToRemove = ref(null);
const isRemoveModalOpen = ref(false);

const filteredFriends = computed(() => {
  if (!searchQuery.value) return friendsList.value;
  const query = searchQuery.value.toLowerCase();
  return friendsList.value.filter((friend) =>
    friend.userName?.toLowerCase().includes(query)
  );
});

const fetchFriends = async () => {
  if (!user.value?.uid) return;

  isLoading.value = true;
  try {
    // Get the user's friends list
    const userDoc = await getDoc(doc($firestore, 'users', user.value.uid));
    if (!userDoc.exists()) return;

    const friendIds = userDoc.data().friends || [];

    // Get only public data from userProfiles collection
    const friendsData = await Promise.all(
      friendIds.map(async (friendId: string) => {
        const profileDoc = await getDoc(
          doc($firestore, 'userProfiles', friendId)
        );

        if (profileDoc.exists()) {
          return {
            uid: profileDoc.id,
            userName: profileDoc.data().userName || 'Anonymous',
            photoURL: profileDoc.data().photoURL || null,
          };
        }
        return null;
      })
    );

    friendsList.value = friendsData.filter(Boolean);
  } catch (error) {
    console.error('Error fetching friends:', error);
    logger('Error fetching friends', error);
    showToast(t('friends.notifications.fetchError'), 'error');
  } finally {
    isLoading.value = false;
  }
};

const showRemoveConfirmation = (friend) => {
  friendToRemove.value = friend;
  isRemoveModalOpen.value = true;
};

const confirmRemoveFriend = async () => {
  if (!friendToRemove.value || !user.value?.uid) return;

  try {
    const userRef = doc($firestore, 'users', user.value.uid);
    await updateDoc(userRef, {
      friends: arrayRemove(friendToRemove.value.uid),
    });

    friendsList.value = friendsList.value.filter(
      (friend) => friend.uid !== friendToRemove.value.uid
    );
    isRemoveModalOpen.value = false;
    friendToRemove.value = null;
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    showToast(t('friends.notifications.removeError'), 'error');
  }
};

const startChat = (friend) => {
  receiverId.value = friend.uid;
  showChatModal();
};

const navigateToSearch = () => {
  router.push(localePath('/'));
};

// Fetch friends when user is authenticated
watchEffect(() => {
  if (user.value?.uid) {
    fetchFriends();
  }
});
</script>

<style lang="scss" scoped>
.friends-container {
  max-width: 800px;
  margin: calc(70px + env(safe-area-inset-top)) 10px 10px 10px;
}

.friends-header {
  margin-bottom: 24px;

  h2 {
    margin-bottom: 16px;
    font-size: 1.5rem;
  }
}

.search-box {
  position: relative;

  .search-input {
    padding-left: 40px;
  }

  .search-icon {
    position: absolute;
    left: 12px;
    top: 50%;
    transform: translateY(-50%);
    color: var(--color-gray);
  }
}

.friends-loading,
.friends-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 0;
  color: var(--color-gray);
  text-align: center;

  .empty-icon {
    font-size: 48px;
    margin-bottom: 16px;
  }

  .find-friends-btn {
    max-width: 200px;
    margin-top: 20px;
  }
}

.friends-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.friend-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  background: var(--color-white);
  border: 1px solid var(--color-gray-light);
  border-radius: 10px;
  transition: transform 0.2s ease;
}

.friend-info {
  display: flex;
  align-items: center;
  gap: 16px;
}

.friend-name {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 150px; // Adjust the max-width as needed
}

.friend-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--color-gray-light);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.friend-status {
  font-size: 0.875rem;
  color: var(--color-gray);

  &.is-online {
    color: var(--color-green);

    &::before {
      content: '';
      display: inline-block;
      width: 8px;
      height: 8px;
      background: currentColor;
      border-radius: 50%;
      margin-right: 6px;
    }
  }
}

.friend-actions {
  display: flex;
  gap: 8px;
}

.action-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  font-size: 0.875rem;
  border-radius: 10px;
  width: auto;

  &.message-btn {
    background-color: var(--color-blue);
    color: var(--color-white);
  }

  &.remove-btn {
    background-color: transparent;
    color: var(--color-red);
    border: 1px solid currentColor;

    &:hover {
      background-color: rgba(220, 53, 69, 0.1);
    }
  }
}

.remove-confirmation {
  text-align: center;
}

.modal-actions {
  display: flex;
  gap: 12px;
  justify-content: center;
  margin-top: 20px;

  button {
    width: auto;
  }

  .cancel-btn {
    background-color: transparent;
    color: var(--color-gray);
  }

  .confirm-btn {
    background-color: var(--color-red);
    color: var(--color-white);
  }
}

@media (max-width: 640px) {
  .friend-card {
    flex-direction: column;
    align-items: stretch;
    gap: 16px;
  }

  .friend-actions {
    justify-content: stretch;

    .action-btn {
      flex: 1;
      justify-content: center;
    }
  }
}
</style>
