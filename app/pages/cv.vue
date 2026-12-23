<script setup>
const pdfPreviewUrl = 'https://drive.google.com/file/d/1G80nixzjcZ9YVLxIaHugn1B_x28LA7RB/preview'
const pdfDownloadUrl = 'https://drive.google.com/uc?export=download&id=1G80nixzjcZ9YVLxIaHugn1B_x28LA7RB'
</script>

<template>
    <div class="cv-wrapper">
        <iframe :src="pdfPreviewUrl" frameborder="0" allow="autoplay" />

        <v-btn class="cv-dl-btn" icon="mdi-download" variant="tonal" size="large" :href="pdfDownloadUrl"
            target="_blank" />
    </div>
</template>

<style scoped>
.cv-wrapper {
    position: relative;
    width: 100%;
    height: calc(100vh - 16px);
    border-radius: 2rem;
    overflow: hidden;
    background-color: #1d1e1e;
}

.cv-wrapper iframe {
    width: 100%;
    height: 100%;
    border: 0;
    padding: 2rem;
}

.cv-dl-btn {
    position: absolute;
    bottom: 24px;
    right: 24px;
    z-index: 20;
}

@media (max-width: 959.98px) {
    .cv-wrapper {
        height: calc(100dvh - 84px);
        border-radius: 0;
    }

    .cv-wrapper iframe {
        padding: 0.75rem;
    }
}
</style>