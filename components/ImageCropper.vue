<template>
  <div class="simple-image-cropper">
    <!-- Image selection stage -->
    <div v-if="!imageSelected" class="image-selector">
      <div class="upload-box" @click="triggerFileInput">
        <div v-if="isLoading" class="loading-overlay">
          <div class="loader-spinner">
            <i class="fa-solid fa-spinner fa-spin"></i>
          </div>
          <span>Loading...</span>
        </div>
        <div v-else-if="previewUrl" class="preview">
          <img :src="previewUrl" alt="Current profile" />
          <div class="overlay">
            <i class="fa-solid fa-camera"></i>
            <span>Change</span>
          </div>
        </div>
        <div v-else class="placeholder">
          <i class="fa-solid fa-camera"></i>
          <span>Select Image</span>
        </div>
      </div>
      <input
        ref="fileInput"
        type="file"
        accept="image/*"
        class="hidden"
        @change="onFileSelected"
      />
    </div>

    <!-- Image cropping stage -->
    <div v-else class="crop-container">
      <!-- Loading overlay for image loading or processing -->
      <div v-if="isLoading" class="full-loading-overlay">
        <div class="loader-content">
          <i class="fa-solid fa-spinner fa-spin fa-2x"></i>
          <span>{{ loadingMessage }}</span>
        </div>
      </div>

      <!-- Original image for reference -->
      <div class="original-container">
        <img
          ref="sourceImage"
          :src="sourceImageUrl"
          alt="Source"
          @load="initializeCropping"
        />
        <!-- Crop selection box (draggable rectangle) -->
        <div
          ref="cropBox"
          class="crop-box"
          :style="cropBoxStyle"
          @mousedown="startDrag"
          @touchstart="startDrag"
        >
          <!-- Resize handles -->
          <div
            class="resize-handle tl"
            @mousedown.stop="startResize('tl')"
            @touchstart.stop="startResize('tl')"
          ></div>
          <div
            class="resize-handle tr"
            @mousedown.stop="startResize('tr')"
            @touchstart.stop="startResize('tr')"
          ></div>
          <div
            class="resize-handle bl"
            @mousedown.stop="startResize('bl')"
            @touchstart.stop="startResize('bl')"
          ></div>
          <div
            class="resize-handle br"
            @mousedown.stop="startResize('br')"
            @touchstart.stop="startResize('br')"
          ></div>
        </div>
      </div>

      <!-- Controls -->
      <div class="crop-controls">
        <button class="cancel-btn" :disabled="isLoading" @click="cancelCrop">
          {{ $t('common.cancel') }}
        </button>
        <button
          class="crop-btn"
          :disabled="isLoading"
          @click="applyAndUploadCrop"
        >
          <i v-if="isLoading" class="fa-solid fa-spinner fa-spin"></i>
          <span>{{
            isLoading
              ? $t('common.loading')
              : $t('settings.profile.cropAndSave')
          }}</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  previewUrl: {
    type: String,
    default: '',
  },
  aspectRatio: {
    type: Number,
    default: 1, // Square by default
  },
});

const emit = defineEmits(['crop-complete', 'crop-cancel']);

// Refs
const fileInput = ref(null);
const sourceImage = ref(null);
const cropBox = ref(null);
const sourceImageUrl = ref('');
const imageSelected = ref(false);
const isLoading = ref(false);
const loadingMessage = ref('Loading image...');

// Crop box position and size
const cropPosition = ref({ x: 0, y: 0 });
const cropSize = ref({ width: 150, height: 150 });
const isDragging = ref(false);
const resizing = ref(false);
const resizeHandle = ref(null);
const startPos = ref({ x: 0, y: 0 });
const aspectRatio = ref(props.aspectRatio);

// Computed style for crop box
const cropBoxStyle = computed(() => ({
  left: `${cropPosition.value.x}px`,
  top: `${cropPosition.value.y}px`,
  width: `${cropSize.value.width}px`,
  height: `${cropSize.value.height}px`,
}));

// Methods
const triggerFileInput = () => {
  if (isLoading.value) return;
  fileInput.value.click();
};

const onFileSelected = (event) => {
  const file = event.target.files[0];
  if (!file) return;

  // Show loading while processing the file
  isLoading.value = true;
  loadingMessage.value = 'Loading image...';

  // Create object URL for the image
  sourceImageUrl.value = URL.createObjectURL(file);
  imageSelected.value = true;
};

const initializeCropping = () => {
  // Initialize crop box in center of image
  if (sourceImage.value) {
    const imgRect = sourceImage.value.getBoundingClientRect();
    const size = Math.min(imgRect.width, imgRect.height) * 0.8;

    cropSize.value = {
      width: size,
      height: size,
    };

    cropPosition.value = {
      x: (imgRect.width - size) / 2,
      y: (imgRect.height - size) / 2,
    };

    // Hide loading once image is initialized
    setTimeout(() => {
      isLoading.value = false;
    }, 300);
  }
};

// Drag handlers
const startDrag = (e) => {
  // Prevent handling if we're resizing or loading
  if (resizing.value || isLoading.value) return;

  isDragging.value = true;

  // Get starting position from mouse or touch
  const clientX = e.clientX || (e.touches && e.touches[0].clientX);
  const clientY = e.clientY || (e.touches && e.touches[0].clientY);

  startPos.value = {
    x: clientX - cropPosition.value.x,
    y: clientY - cropPosition.value.y,
  };

  // Add event listeners for move and end
  document.addEventListener('mousemove', onDrag);
  document.addEventListener('touchmove', onDrag, { passive: false });
  document.addEventListener('mouseup', endDrag);
  document.addEventListener('touchend', endDrag);

  // Only prevent default for mouse events
  if (e.type !== 'touchstart') {
    e.preventDefault();
  }
};

const onDrag = (e) => {
  if (!isDragging.value) return;

  const clientX = e.clientX || (e.touches && e.touches[0].clientX);
  const clientY = e.clientY || (e.touches && e.touches[0].clientY);

  // Calculate new position
  let newX = clientX - startPos.value.x;
  let newY = clientY - startPos.value.y;

  // Get image boundaries
  const imgRect = sourceImage.value.getBoundingClientRect();

  // Constrain crop box to image boundaries
  newX = Math.max(0, Math.min(newX, imgRect.width - cropSize.value.width));
  newY = Math.max(0, Math.min(newY, imgRect.height - cropSize.value.height));

  cropPosition.value = { x: newX, y: newY };

  // Prevent scrolling on mobile
  if (e.type === 'touchmove') {
    e.preventDefault();
  }
};

const endDrag = () => {
  isDragging.value = false;
  document.removeEventListener('mousemove', onDrag);
  document.removeEventListener('touchmove', onDrag);
  document.removeEventListener('mouseup', endDrag);
  document.removeEventListener('touchend', endDrag);
};

// Resize handlers
const startResize = (handle) => {
  if (isLoading.value) return;

  resizing.value = true;
  resizeHandle.value = handle;

  // Get starting position
  const clientX = event.clientX || (event.touches && event.touches[0].clientX);
  const clientY = event.clientY || (event.touches && event.touches[0].clientY);

  startPos.value = {
    x: clientX,
    y: clientY,
    cropX: cropPosition.value.x,
    cropY: cropPosition.value.y,
    width: cropSize.value.width,
    height: cropSize.value.height,
  };

  // Add event listeners
  document.addEventListener('mousemove', onResize);
  document.addEventListener('touchmove', onResize, { passive: false });
  document.addEventListener('mouseup', endResize);
  document.addEventListener('touchend', endResize);

  // Prevent default action but only for mouse events
  if (event.type !== 'touchstart') {
    event.preventDefault();
  }

  // Stop propagation to prevent drag from starting
  event.stopPropagation();
};

const onResize = (e) => {
  if (!resizing.value) return;

  const clientX = e.clientX || (e.touches && e.touches[0].clientX);
  // const clientY = e.clientY || (e.touches && e.touches[0].clientY);

  const deltaX = clientX - startPos.value.x;
  // const deltaY = clientY - startPos.value.y;

  // Get image boundaries
  const imgRect = sourceImage.value.getBoundingClientRect();

  // Handle different resize directions
  let newWidth = startPos.value.width;
  let newHeight = startPos.value.height;
  let newX = startPos.value.cropX;
  let newY = startPos.value.cropY;

  // Different logic based on which handle is being dragged
  switch (resizeHandle.value) {
    case 'br': // bottom-right
      newWidth = Math.max(50, startPos.value.width + deltaX);
      newHeight = newWidth / aspectRatio.value; // Maintain aspect ratio
      break;

    case 'bl': // bottom-left
      newWidth = Math.max(50, startPos.value.width - deltaX);
      newHeight = newWidth / aspectRatio.value;
      newX = startPos.value.cropX + (startPos.value.width - newWidth);
      break;

    case 'tr': // top-right
      newWidth = Math.max(50, startPos.value.width + deltaX);
      newHeight = newWidth / aspectRatio.value;
      newY = startPos.value.cropY + (startPos.value.height - newHeight);
      break;

    case 'tl': // top-left
      newWidth = Math.max(50, startPos.value.width - deltaX);
      newHeight = newWidth / aspectRatio.value;
      newX = startPos.value.cropX + (startPos.value.width - newWidth);
      newY = startPos.value.cropY + (startPos.value.height - newHeight);
      break;
  }

  // Ensure crop box stays within image boundaries
  newX = Math.max(0, Math.min(newX, imgRect.width - newWidth));
  newY = Math.max(0, Math.min(newY, imgRect.height - newHeight));

  // Update crop box
  cropPosition.value = { x: newX, y: newY };
  cropSize.value = { width: newWidth, height: newHeight };

  // Prevent scrolling on mobile
  if (e.type === 'touchmove') {
    e.preventDefault();
  }
};

const endResize = () => {
  resizing.value = false;

  document.removeEventListener('mousemove', onResize);
  document.removeEventListener('touchmove', onResize);
  document.removeEventListener('mouseup', endResize);
  document.removeEventListener('touchend', endResize);
};

const applyAndUploadCrop = () => {
  if (isLoading.value) return;

  // Set loading state
  isLoading.value = true;
  loadingMessage.value = 'Processing image...';

  // Use setTimeout to allow the UI to update before heavy processing
  setTimeout(() => {
    // Create canvas and context
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    // Set canvas dimensions to our desired output size
    canvas.width = 500;
    canvas.height = 500;

    // Get image and crop dimensions
    const imgRect = sourceImage.value.getBoundingClientRect();

    // Calculate crop position as ratio of the image size
    const cropRatioX = cropPosition.value.x / imgRect.width;
    const cropRatioY = cropPosition.value.y / imgRect.height;
    const cropRatioWidth = cropSize.value.width / imgRect.width;
    const cropRatioHeight = cropSize.value.height / imgRect.height;

    // Apply crop
    ctx.drawImage(
      sourceImage.value,
      cropRatioX * sourceImage.value.naturalWidth,
      cropRatioY * sourceImage.value.naturalHeight,
      cropRatioWidth * sourceImage.value.naturalWidth,
      cropRatioHeight * sourceImage.value.naturalHeight,
      0,
      0,
      canvas.width,
      canvas.height
    );

    // Convert to blob
    canvas.toBlob(
      async (blob) => {
        if (blob) {
          // Create a File from the Blob
          const croppedFile = new File([blob], 'profile-picture.webp', {
            type: 'image/webp',
            lastModified: Date.now(),
          });

          // Emit the cropped file
          emit('crop-complete', croppedFile);
          resetCrop();
        } else {
          isLoading.value = false;
          alert('Error processing the image. Please try again.');
        }
      },
      'image/webp',
      0.9
    );
  }, 100);
};

const cancelCrop = () => {
  if (isLoading.value) return;
  resetCrop();
  emit('crop-cancel');
};

const resetCrop = () => {
  if (sourceImageUrl.value) {
    URL.revokeObjectURL(sourceImageUrl.value);
  }
  sourceImageUrl.value = '';
  imageSelected.value = false;
  cropPosition.value = { x: 0, y: 0 };
  isLoading.value = false;
};

// Clean up
onUnmounted(() => {
  resetCrop();
  document.removeEventListener('mousemove', onDrag);
  document.removeEventListener('touchmove', onDrag);
  document.removeEventListener('mouseup', endDrag);
  document.removeEventListener('touchend', endDrag);
  document.removeEventListener('mousemove', onResize);
  document.removeEventListener('touchmove', onResize);
  document.removeEventListener('mouseup', endResize);
  document.removeEventListener('touchend', endResize);
});
</script>

<style scoped>
.simple-image-cropper {
  width: 100%;
}

.hidden {
  display: none;
}

.image-selector {
  display: flex;
  justify-content: center;
  margin-bottom: 20px;
}

.upload-box {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  border: 2px dashed #ccc;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  overflow: hidden;
  position: relative;
}

.placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  color: #777;
}

.placeholder i {
  font-size: 32px;
  margin-bottom: 8px;
}

.preview {
  width: 100%;
  height: 100%;
  position: relative;
}

.preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: white;
  opacity: 0;
  transition: opacity 0.3s;
}

.upload-box:hover .overlay {
  opacity: 1;
}

/* Loading indicators */
.loading-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: rgba(255, 255, 255, 0.8);
  color: var(--color-gray);
  gap: 10px;
  z-index: 10;
}

.full-loading-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(255, 255, 255, 0.8);
  z-index: 100;
}

.loader-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  color: var(--color-blue);
  padding: 20px;
  border-radius: 8px;
}

.loader-spinner {
  font-size: 24px;
  color: var(--color-blue);
}

.crop-container {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  position: relative;
}

.original-container {
  position: relative;
  max-width: 100%;
  overflow: hidden;
}

.original-container img {
  display: block;
  max-width: 100%;
}

.crop-box {
  position: absolute;
  border: 2px dashed white;
  box-shadow: 0 0 0 9999px rgba(0, 0, 0, 0.5);
  cursor: move;
}

.resize-handle {
  position: absolute;
  width: 20px;
  height: 20px;
  background-color: white;
  border: 1px solid #ccc;
  border-radius: 50%;
  z-index: 10;
}

.resize-handle.tl {
  top: -10px;
  left: -10px;
  cursor: nwse-resize;
}

.resize-handle.tr {
  top: -10px;
  right: -10px;
  cursor: nesw-resize;
}

.resize-handle.bl {
  bottom: -10px;
  left: -10px;
  cursor: nesw-resize;
}

.resize-handle.br {
  bottom: -10px;
  right: -10px;
  cursor: nwse-resize;
}

.crop-controls {
  display: flex;
  gap: 10px;
  margin-top: 10px;
  width: 100%;
}

.cancel-btn {
  background-color: #f1f1f1;
  color: #333;
}

.cancel-btn:hover:not(:disabled) {
  background-color: #e0e0e0;
}

.crop-btn {
  background-color: #4285f4;
  color: white;
}

.crop-btn:hover:not(:disabled) {
  background-color: #3367d6;
}

/* Make crop box handles more visible on mobile */
@media (max-width: 768px) {
  .resize-handle {
    width: 24px;
    height: 24px;
  }
}
</style>
