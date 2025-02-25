# CommentForm.vue
<template>
  <div class="comment-form" :class="{ 'keyboard-visible': isKeyboardVisible }">
    <form @submit.prevent="handleSubmit">
      <div class="input-wrapper">
        <textarea
          ref="textareaRef"
          v-model="inputText"
          :placeholder="placeholder"
          rows="1"
          :disabled="disabled"
          @input="autoGrow"
          @keydown.enter.exact.prevent="handleKeyDownEnter"
          @keydown.enter.shift.exact="handleNewLine"
          @focus="handleFocus"
        ></textarea>
        <button
          type="button"
          class="emoji-button"
          :disabled="disabled"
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
</template>

<script setup lang="ts">
import { Capacitor } from '@capacitor/core';
import { Keyboard } from '@capacitor/keyboard';

const props = defineProps({
  disabled: {
    type: Boolean,
    default: false,
  },
  placeholder: {
    type: String,
    default: 'Type a message...',
  },
});

const emit = defineEmits<{
  (e: 'submit', text: string): void;
  (e: 'input-focus'): void; // Add this to emit types
}>();

const isKeyboardVisible = ref(false);
const inputText = ref('');
const showEmojiPicker = ref(false);
const textareaRef = ref<HTMLTextAreaElement | null>(null);

// Check if running on native platform
const isNativePlatform = Capacitor.isNativePlatform();

const handleFocus = () => {
  emit('input-focus');
};

onMounted(async () => {
  if (isNativePlatform) {
    // Only add keyboard listeners on native platforms
    await Keyboard.addListener('keyboardWillShow', () => {
      isKeyboardVisible.value = true;
    });

    await Keyboard.addListener('keyboardWillHide', () => {
      isKeyboardVisible.value = false;
    });
  }
});

onUnmounted(async () => {
  if (isNativePlatform) {
    // Only remove listeners if we're on native platform
    await Keyboard.removeAllListeners();
  }
});

const onSelectEmoji = (emoji: string) => {
  inputText.value += emoji;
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

const handleNewLine = () => {
  const textarea = textareaRef.value;
  if (!textarea) return;

  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;
  inputText.value =
    inputText.value.substring(0, start) + '\n' + inputText.value.substring(end);

  nextTick(() => {
    textarea.selectionStart = textarea.selectionEnd = start + 1;
  });
};

const handleKeyDownEnter = () => {
  handleSubmit();
};

const handleSubmit = () => {
  const trimmedText = inputText.value.trim();
  if (!trimmedText || props.disabled) return;

  emit('submit', trimmedText);
  inputText.value = '';
  textareaRef.value!.style.height = 'auto';
};
</script>

<style lang="scss" scoped>
.comment-form {
  display: flex;
  flex-direction: column;
  min-height: 30px;
  background-color: var(--color-white);
  position: relative;
  z-index: 1000;

  &.keyboard-visible {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    padding: 10px;
    background-color: var(--color-white);
    box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.1);
  }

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

    &:focus {
      outline: none;
      border-color: var(--color-blue);
    }

    &:disabled {
      background-color: var(--color-gray-light);
      cursor: not-allowed;
    }
  }

  .emoji-button {
    position: absolute;
    right: 4px;
    bottom: 6px;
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

    &:hover:not(:disabled) {
      background-color: var(--color-gray-light);
    }

    &:disabled {
      cursor: not-allowed;
      opacity: 0.6;
    }
  }

  .submit-button {
    color: var(--color-black);
    display: flex;
    justify-content: center;
    align-items: center;
    border: 1px solid var(--color-gray);
    border-radius: 10px;
    width: 39px;
    height: 39px;
    background-color: transparent;
    transition: background-color 0.2s;

    &:hover:not(:disabled) {
      background-color: var(--color-gray-light);
    }
  }
}

.keyboard-visible {
  .emoji-picker {
    bottom: 100%;
    right: 0;
  }
}

// Add CSS to handle viewport height on Android
@supports (-webkit-touch-callout: none) {
  .comment-form {
    padding-bottom: env(safe-area-inset-bottom);
  }
}

.emoji-picker {
  position: absolute;
  bottom: 50px;
  right: 0;
  margin-bottom: 8px;
  z-index: 10;
  background-color: var(--color-white);
  border: 1px solid var(--color-gray-light);
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}
</style>
