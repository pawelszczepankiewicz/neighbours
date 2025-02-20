<template>
  <div ref="emojiRef" class="emoji-picker">
    <!-- Emojis grid -->
    <div class="emojis-container">
      <span
        v-for="emoji in currentEmojis"
        :key="emoji + Math.random()"
        class="emoji"
        @click="addEmoji(emoji)"
      >
        {{ emoji }}
      </span>
    </div>

    <!-- Categories -->
    <div class="categories-container">
      <button
        v-for="(category, key) in categories"
        :key="key"
        class="category-btn"
        :class="{ active: selectedCategory === key }"
        @click="selectCategory(key)"
      >
        {{ category.icon }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
const emojiRef = ref();
const selectedCategory = ref('smileys');

const emit = defineEmits(['on-select-emoji']);

// Your original emojis array becomes the smileys category
const categories = {
  smileys: {
    icon: '😀',
    emojis: [
      '😀',
      '😃',
      '😄',
      '😁',
      '😆',
      '😅',
      '😂',
      '🤣',
      '☺️',
      '😊',
      '😇',
      '🙂',
      '🙃',
      '😉',
      '😌',
      '😍',
      '🥰',
      '😘',
      '😗',
      '😙',
      '😚',
      '😋',
      '😛',
      '😝',
      '😜',
      '🤪',
      '🤨',
      '🧐',
      '🤓',
      '😎',
      '🥸',
      '🤩',
      '🥳',
      '😏',
      '😒',
      '😞',
      '😔',
      '😟',
      '😕',
      '🙁',
      '☹️',
      '😣',
      '😖',
      '😫',
      '😩',
      '🥺',
      '😢',
      '😭',
      '😮‍💨',
      '😤',
      '😠',
      '😡',
      '🤬',
      '🤯',
      '😳',
      '🥵',
      '🥶',
      '😱',
      '😨',
      '😰',
      '😥',
      '😓',
      '🫣',
      '🤗',
      '🫡',
      '🤔',
      '🫢',
      '🤭',
      '🤫',
      '🤥',
      '😶',
      '😶‍🌫️',
      '😐',
      '😑',
      '😬',
      '🫨',
      '🫠',
      '🙄',
      '😯',
      '😦',
      '😧',
      '😮',
      '😲',
      '🥱',
      '😴',
      '🤤',
      '😪',
      '😵',
      '😵‍💫',
      '🫥',
      '🤐',
      '🥴',
      '🤢',
      '🤮',
      '🤧',
      '😷',
      '🤒',
      '🤕',
      '🤑',
      '🤠',
    ],
  },
  people: {
    icon: '👋',
    emojis: [
      '👋',
      '🤚',
      '🖐️',
      '✋',
      '🖖',
      '👌',
      '🤌',
      '🤏',
      '✌️',
      '🤞',
      '🫰',
      '🤟',
      '🤘',
      '🤙',
      '👈',
      '👉',
      '👆',
      '🖕',
      '👇',
      '☝️',
      '👍',
      '👎',
      '✊',
      '👊',
      '🤛',
      '🤜',
      '👏',
      '🙌',
      '👐',
      '🤲',
      '🤝',
      '🙏',
      '✍️',
      '💅',
      '🤳',
      '💪',
      '🦾',
      '🦿',
      '🦵',
      '🦶',
      '👂',
      '🦻',
      '👃',
      '🧠',
      '🫀',
      '🫁',
      '🦷',
      '🦴',
      '👀',
      '👁️',
      '👶',
      '👧',
      '🧒',
      '👦',
      '👩',
      '🧑',
      '👨',
      '👩‍🦱',
      '🧑‍🦱',
      '👨‍🦱',
      '👩‍🦰',
      '🧑‍🦰',
      '👨‍🦰',
      '👱‍♀️',
      '👱',
      '👱‍♂️',
      '👩‍🦳',
      '🧑‍🦳',
      '👨‍🦳',
      '👩‍🦲',
      '🧑‍🦲',
      '👨‍🦲',
      '🧔‍♀️',
      '🧔',
      '🧔‍♂️',
      '👵',
      '🧓',
      '👴',
      '👲',
      '👳‍♀️',
      '🧕',
      '🤰',
      '🫃',
      '🫄',
      '👼',
      '🤶',
      '🎅',
      '👸',
      '🤴',
      '👰',
      '🤵‍♀️',
      '🤵',
      '🤵‍♂️',
      '🧙‍♀️',
      '🧙',
      '🧙‍♂️',
      '🧝‍♀️',
      '🧝',
      '🧝‍♂️',
      '🧛‍♀️',
    ],
  },
  nature: {
    icon: '🌺',
    emojis: [
      '🌺',
      '🌸',
      '💐',
      '🌷',
      '🌹',
      '🌻',
      '🌼',
      '🌱',
      '🌿',
      '🍀',
      '🎍',
      '🪴',
      '🎋',
      '🍃',
      '🍂',
      '🍁',
      '🍄',
      '🌾',
      '💮',
      '🌳',
      '🌲',
      '🌵',
      '🌴',
      '🌊',
      '🌬️',
      '🌪️',
      '🌈',
      '☀️',
      '🌤️',
      '⛅',
      '🌥️',
      '☁️',
      '🌦️',
      '🌧️',
      '⛈️',
      '🌩️',
      '🌨️',
      '❄️',
      '☃️',
      '⛄',
      '🌫️',
      '🌪️',
      '🌎',
      '🌍',
      '🌏',
      '🌑',
      '🌒',
      '🌓',
      '🌔',
      '🌕',
      '🐶',
      '🐱',
      '🐭',
      '🐹',
      '🐰',
      '🦊',
      '🐻',
      '🐼',
      '🐨',
      '🐯',
      '🦁',
      '🐮',
      '🐷',
      '🐽',
      '🐸',
      '🐵',
      '🙈',
      '🙉',
      '🙊',
      '🐒',
      '🐔',
      '🐧',
      '🐦',
      '🐤',
      '🐣',
      '🐥',
      '🦆',
      '🦅',
      '🦉',
      '🦇',
      '🐺',
      '🐗',
      '🐴',
      '🦄',
      '🐝',
      '🪱',
      '🐛',
      '🦋',
      '🐌',
      '🐞',
      '🐜',
      '🪰',
      '🪲',
      '🪳',
      '🦗',
      '🕷️',
      '🕸️',
      '🦂',
      '🐢',
      '🐍',
    ],
  },
  food: {
    icon: '🍔',
    emojis: [
      '🍔',
      '🍟',
      '🍕',
      '🌭',
      '🍿',
      '🧂',
      '🥨',
      '🥪',
      '🌮',
      '🌯',
      '🫔',
      '🥙',
      '🧆',
      '🥚',
      '🍳',
      '🥘',
      '🍲',
      '🫕',
      '🥣',
      '🥗',
      '🍿',
      '🧈',
      '🧂',
      '🥫',
      '🍱',
      '🍘',
      '🍙',
      '🍚',
      '🍛',
      '🍜',
      '🍝',
      '🍠',
      '🍢',
      '🍣',
      '🍤',
      '🍥',
      '🥮',
      '🍡',
      '🥟',
      '🥠',
      '🥡',
      '🦪',
      '🍦',
      '🍧',
      '🍨',
      '🍩',
      '🍪',
      '🎂',
      '🍰',
      '🧁',
      '🥧',
      '🍫',
      '🍬',
      '🍭',
      '🍮',
      '🍯',
      '🍼',
      '🥛',
      '☕',
      '🫖',
      '🍵',
      '🍶',
      '🍾',
      '🍷',
      '🍸',
      '🍹',
      '🍺',
      '🍻',
      '🥂',
      '🥃',
      '🫗',
      '🥤',
      '🧋',
      '🧃',
      '🧉',
      '🧊',
      '🥝',
      '🥥',
      '🍇',
      '🍈',
      '🍉',
      '🍊',
      '🍋',
      '🍌',
      '🍍',
      '🥭',
      '🍎',
      '🍏',
      '🍐',
      '🍑',
      '🍒',
      '🍓',
      '🫐',
      '🥝',
      '🍅',
      '🫒',
      '🥥',
      '🥑',
      '🥔',
      '🥕',
    ],
  },
  activities: {
    icon: '⚽',
    emojis: [
      '⚽',
      '🏀',
      '🏈',
      '⚾',
      '🥎',
      '🎾',
      '🏐',
      '🏉',
      '🥏',
      '🎱',
      '🪀',
      '🏓',
      '🏸',
      '🏒',
      '🏑',
      '🥍',
      '🏏',
      '🪃',
      '🥅',
      '⛳',
      '🪁',
      '🎣',
      '🤿',
      '🎽',
      '🎿',
      '⛷️',
      '🏂',
      '🛷',
      '🎯',
      '🎳',
      '🎮',
      '🎰',
      '🎲',
      '🧩',
      '🪩',
      '🎭',
      '🎨',
      '🎪',
      '🎤',
      '🎧',
      '🎼',
      '🎹',
      '🥁',
      '🎷',
      '🎺',
      '🪗',
      '🎸',
      '🎵',
      '🎶',
      '👾',
      '🎯',
      '🎱',
      '🎳',
      '🎮',
      '🎰',
      '🎲',
      '🎭',
      '🎨',
      '🎪',
      '🎤',
      '🎫',
      '🎟️',
      '🎪',
      '🎭',
      '🎨',
      '🧵',
      '🪡',
      '🧶',
      '🪢',
      '🎹',
      '🎼',
      '🎵',
      '🎶',
      '🎙️',
      '🎚️',
      '🎛️',
      '🎤',
      '🎧',
      '🎷',
      '🎺',
      '🎸',
      '🪕',
      '🎻',
      '🥁',
      '🪘',
      '🎬',
      '🏹',
      '🎣',
      '🤿',
      '🎽',
      '🎿',
      '⛷️',
      '🏂',
      '🪂',
      '🏋️‍♀️',
      '🏋️',
      '🏋️‍♂️',
      '🤼‍♀️',
      '🤼',
      '🤼‍♂️',
    ],
  },
};

const currentEmojis = computed(() => {
  return categories[selectedCategory.value]?.emojis || [];
});

const selectCategory = (category: string) => {
  selectedCategory.value = category;
};

const addEmoji = (emoji: string) => {
  emit('on-select-emoji', emoji);
};

onMounted(() => {
  setTimeout(() => {
    document.addEventListener('click', handleClickInside);
  }, 500);
});

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickInside);
});

const handleClickInside = (event: MouseEvent) => {
  if (!(emojiRef.value && emojiRef.value.contains(event.target))) {
    emit('on-select-emoji', '');
  }
};
</script>

<style lang="scss" scoped>
.emoji-picker {
  background-color: white;
  padding: 5px;
  border-radius: 10px;
  text-align: center;
  display: flex;
  flex-direction: column;
}

.emojis-container {
  max-height: 260px;
  overflow: auto;
  padding: 5px;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background-color: var(--color-gray-light);
    border-radius: 3px;
  }
}

.emoji {
  display: inline-block;
  padding: 5px;
  font-size: 20px;
  cursor: pointer;
  transition: transform 0.2s;

  &:hover {
    transform: scale(1.2);
  }
}

.categories-container {
  display: flex;
  overflow-x: auto;
  padding: 5px;
  border-top: 1px solid var(--color-gray-light);
  margin-top: 5px;
  scrollbar-width: none;
  -ms-overflow-style: none;

  &::-webkit-scrollbar {
    display: none;
  }
}

.category-btn {
  background: none;
  border: none;
  padding: 5px;
  font-size: 18px;
  cursor: pointer;
  filter: grayscale(1);
  transition: opacity 0.2s;

  &:hover,
  &.active {
    opacity: 1;
  }
}
</style>
