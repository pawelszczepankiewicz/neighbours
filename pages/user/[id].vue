<template>
  <section class="user-offers-section">
    <PageTitleBack :title="pageTitle" />

    <div v-if="isLoading" class="loading-container">
      <LoaderIcon />
    </div>

    <div v-else-if="error" class="error-container">
      <p>{{ error }}</p>
    </div>

    <div v-else>
      <!-- User Profile Section -->
      <div v-if="userProfile" class="user-profile">
        <div class="profile-header">
          <div class="profile-avatar">
            <NeighborsImage
              v-if="userProfile.photoURL"
              :user-photo="userProfile.photoURL"
            />
            <span v-else class="default-avatar fa-regular fa-user"></span>
          </div>
          <div class="profile-info">
            <h2 class="profile-name">
              {{ userProfile.userName || $t('common.anonymous') }}
            </h2>

            <!-- Friend button (if not viewing own profile) -->
            <div v-if="userId !== user?.uid" class="friend-actions">
              <button
                class="friend-btn"
                :class="{ 'is-friend': isFriend }"
                @click="toggleFriendship"
              >
                <span v-if="isFriend" class="fa-solid fa-user-check"></span>
                <span v-else class="fa-solid fa-user-plus"></span>
                {{
                  isFriend
                    ? $t('friends.actions.remove')
                    : $t('friends.actions.add')
                }}
              </button>

              <button class="message-btn" @click="startChat">
                <span class="fa-regular fa-comment"></span>
                {{ $t('friends.actions.message') }}
              </button>
            </div>
          </div>
        </div>

        <!-- User Rating Section -->
        <div
          v-if="userProfile.ratings && userProfile.ratings.length > 0"
          class="rating-summary"
        >
          <div class="star-rating">
            <span
              v-for="n in 5"
              :key="n"
              :class="[
                n <= averageRating ? 'fa-solid fa-star' : 'fa-regular fa-star',
              ]"
            ></span>
            <span class="rating-count">({{ userProfile.ratings.length }})</span>
          </div>
        </div>
      </div>

      <!-- User's Offers Section -->
      <div class="user-offers">
        <h3>{{ $t('user.offers.title') }}</h3>

        <div v-if="userOffers.length === 0" class="no-offers">
          <p>{{ $t('user.offers.noOffers') }}</p>
        </div>

        <NeighborsCards
          v-else
          :cards-list="userOffers"
          :loading="isLoadingOffers"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import {
  collection,
  query,
  where,
  getDocs,
  doc,
  getDoc,
  updateDoc,
  arrayUnion,
  arrayRemove,
} from 'firebase/firestore';

definePageMeta({
  middleware: 'auth',
});

// Get user ID from route params
const route = useRoute();
const userId = route.params.id as string;

// Composables
const { $firestore } = useNuxtApp();
const { user } = useAuth();
const { showToast } = useToast();
const { showChatModal } = useUi();
const receiverId = useState('receiverId');
const { t } = useI18n();

// Refs
const userProfile = ref(null);
const userOffers = ref([]);
const isLoading = ref(true);
const isLoadingOffers = ref(true);
const error = ref('');
const isFriend = ref(false);

// Computed
const pageTitle = computed(() => {
  if (!userProfile.value) return t('user.profile.title');
  return userProfile.value.userName || t('common.anonymous');
});

const averageRating = computed(() => {
  if (!userProfile.value?.ratings || userProfile.value.ratings.length === 0)
    return 0;

  const sum = userProfile.value.ratings.reduce(
    (acc, rating) => acc + rating.rating,
    0
  );
  return Math.round((sum / userProfile.value.ratings.length) * 10) / 10;
});

// Methods
const fetchUserProfile = async () => {
  try {
    isLoading.value = true;

    const profileRef = doc($firestore, 'userProfiles', userId);
    const profileDoc = await getDoc(profileRef);

    if (profileDoc.exists()) {
      userProfile.value = profileDoc.data();
    } else {
      error.value = t('user.profile.notFound');
    }

    // Check if this user is in the current user's friend list
    if (user.value?.uid) {
      const currentUserRef = doc($firestore, 'users', user.value.uid);
      const currentUserDoc = await getDoc(currentUserRef);

      if (currentUserDoc.exists()) {
        const friendsList = currentUserDoc.data().friends || [];
        isFriend.value = friendsList.includes(userId);
      }
    }
  } catch (err) {
    console.error('Error fetching user profile:', err);
    error.value = t('user.profile.error');
  } finally {
    isLoading.value = false;
  }
};

const fetchUserOffers = async () => {
  try {
    isLoadingOffers.value = true;

    const offersRef = collection($firestore, 'offers');
    const q = query(
      offersRef,
      where('userId', '==', userId),
      where('archived', '!=', true)
    );

    const querySnapshot = await getDocs(q);
    userOffers.value = querySnapshot.docs
      .map((doc) => ({ id: doc.id, ...doc.data() }))
      .filter((offer) => !offer.archived);
  } catch (err) {
    console.error('Error fetching user offers:', err);
    error.value = t('user.offers.error');
  } finally {
    isLoadingOffers.value = false;
  }
};

const toggleFriendship = async () => {
  if (!user.value?.uid) return;

  try {
    const userRef = doc($firestore, 'users', user.value.uid);

    if (isFriend.value) {
      // Remove from friends
      await updateDoc(userRef, {
        friends: arrayRemove(userId),
      });
      showToast(t('user.actions.friendRemoved'), 'success');
    } else {
      // Add to friends
      await updateDoc(userRef, {
        friends: arrayUnion(userId),
      });
      showToast(t('user.actions.friendAdded'), 'success');
    }

    // Toggle local state
    isFriend.value = !isFriend.value;
  } catch (err) {
    console.error('Error updating friendship status:', err);
    showToast(t('user.actions.friendError'), 'error');
  }
};

const startChat = () => {
  receiverId.value = userId;
  showChatModal();
};

// Fetch data on mount
onMounted(() => {
  fetchUserProfile();
  fetchUserOffers();
});
</script>

<style lang="scss" scoped>
.user-offers-section {
  margin: calc(70px + env(safe-area-inset-top)) 10px 10px 10px;
}

.loading-container,
.error-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 200px;
}

.error-container {
  color: var(--color-red);
  text-align: center;
}

.user-profile {
  margin-bottom: 20px;
  padding: 15px;
  border-radius: 10px;
  background-color: var(--color-white);
  border: 1px solid var(--color-gray-light);
}

.profile-header {
  display: flex;
  align-items: center;
  gap: 15px;
}

.profile-avatar {
  width: 40px;
  height: 40px;
  min-width: 40px;
  min-height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  overflow: hidden;
  background-color: var(--color-gray-light);

  .default-avatar {
    font-size: 30px;
    color: var(--color-gray);
  }
}

.profile-info {
  flex: 1;
}

.profile-name {
  margin: 0 0 10px 0;
  font-size: 1.5rem;
}

.friend-actions {
  display: flex;
  gap: 10px;
  margin-top: 10px;
  flex-wrap: wrap;

  button {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
    padding: 8px 15px;
    border-radius: 5px;
    font-size: 14px;
    width: auto;
    transition: all 0.2s ease;
  }

  .friend-btn {
    background-color: var(--color-blue-light);
    color: var(--color-blue);

    &.is-friend {
      background-color: var(--color-red-light);
      color: var(--color-red);
    }

    &:hover {
      opacity: 0.9;
    }
  }

  .message-btn {
    background-color: var(--color-blue);
    color: var(--color-white);

    &:hover {
      opacity: 0.9;
    }
  }
}

.rating-summary {
  margin-top: 15px;
  padding-top: 15px;
  border-top: 1px solid var(--color-gray-light);
}

.star-rating {
  display: flex;
  align-items: center;
  gap: 5px;
  color: #ffd700;

  .rating-count {
    color: var(--color-gray);
    margin-left: 5px;
    font-size: 14px;
  }
}

.user-offers {
  margin-top: 20px;

  h3 {
    margin-bottom: 15px;
    font-size: 1.2rem;
  }
}

.no-offers {
  text-align: center;
  padding: 30px;
  color: var(--color-gray);
  background-color: var(--color-white);
  border-radius: 10px;
  border: 1px solid var(--color-gray-light);
}
</style>
