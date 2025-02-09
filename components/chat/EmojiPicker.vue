<template>
  <div ref="emojiRef" class="emoji-picker">
    <span
      v-for="emoji in emojis"
      :key="emoji"
      class="emoji"
      @click="addEmoji(emoji)"
    >
      {{ emoji }}
    </span>
  </div>
</template>

<script setup lang="ts">
const emojiRef = ref();

const emit = defineEmits(['on-select-emoji']);

const addEmoji = (emoji) => {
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

const handleClickInside = (event) => {
  if (!(emojiRef.value && emojiRef.value.contains(event.target))) {
    emit('on-select-emoji', '');
  }
};

const emojis = [
  '😀',
  '😃',
  '😄',
  '😁',
  '😆',
  '😅',
  '😂',
  '🤣',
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
  '😜',
  '😝',
  '😛',
  '🤑',
  '🤗',
  '🤭',
  '🤫',
  '🤔',
  '🤐',
  '🤨',
  '😐',
  '😑',
  '😶',
  '😏',
  '😒',
  '🙄',
  '😬',
  '🤥',
  '😌',
  '😔',
  '😪',
  '🤤',
  '😴',
  '😷',
  '🤒',
  '🤕',
  '🤢',
  '🤮',
  '🤧',
  '🥵',
  '🥶',
  '🥴',
  '😵',
  '🤯',
  '🤠',
  '🥳',
  '😎',
  '🤓',
  '🧐',
  '😕',
  '😟',
  '🙁',
  '☹️',
  '😮',
  '😯',
  '😲',
  '😳',
  '🥺',
  '😦',
  '😧',
  '😨',
  '😰',
  '😥',
  '😢',
  '😭',
  '😱',
  '😖',
  '😣',
  '😞',
  '😓',
  '😩',
  '😫',
  '🥱',
  '😤',
  '😡',
  '😠',
  '🤬',
  '😈',
  '👿',
  '💩',
  '🙌',
  '👏',
  '👋',
  '🤚',
  '🖐️',
  '✋',
  '🖖',
  '👌',
  '✌️',
  '🤞',
  '🤟',
  '🤘',
  '🤙',
  '👈',
  '👉',
  '👆',
  '👇',
  '👍',
  '👎',
  '✊',
  '🤛',
  '🤜',
  '👏',
  '🙇',
  '🤦',
  '🤷',
  '🧏',
  '🤳',
  '💪',
  '🦵',
  '🦶',
  '👂',
  '👃',
  '🙅',
  '🙆',
  '💁',
  '🎵',
  '🎶',
  '🎼',
  '🎤',
  '🎧',
  '🎷',
  '🎸',
  '🎹',
  '🎺',
  '🎻',
  '🥁',
  '🎙️',
  '📻',
  '📯',
  '🔔',
  '🔕',
  '🎚️',
  '🎛️',
  '🔈',
  '🔉',
  '🔊',
  '📢',
  '📣',
];
</script>

<style lang="scss" scoped>
.emoji-picker {
  background-color: var(--background-color);
  padding: 5px;
  border-radius: 10px;
  text-align: center;
  max-height: 310px;
  overflow: auto;
}
.emoji {
  padding: 5px;
  font-size: 20px;
}
</style>
