<template>
    <v-card class="mx-auto my-8 pa-2" max-width="800" rounded="0" elevation="2" style="border-top: 3px solid #E53935">
        <v-card-title class="d-flex align-center ga-2 text-h6 font-weight-bold px-4 pt-4 pb-2">
            <v-icon icon="mdi-school-outline" size="22" color="#E53935" />
            Education
        </v-card-title>

        <div class="px-4 pt-2 pb-4">
            <v-timeline side="end" align="start" density="compact" line-inset="8" truncate-line="both">
                <v-timeline-item v-for="item in education" :key="item.id" :dot-color="item.color" :icon="item.icon"
                    icon-color="white" fill-dot size="default" width="100%">
                    <div class="pl-2">
                        <div class="d-flex flex-column flex-sm-row justify-space-between align-start ga-2 mb-1">
                            <div class="text-subtitle-2 font-weight-bold">
                                {{ item.degree }}
                            </div>

                            <div class="d-flex align-center ga-1 flex-shrink-0">
                                <v-chip v-if="item.honors" size="x-small" rounded="0" color="#F59E0B" variant="tonal"
                                    prepend-icon="mdi-medal-outline">
                                    {{ item.honors }}
                                </v-chip>

                                <v-chip size="x-small" rounded="0" :color="item.color" variant="tonal">
                                    {{ item.period }}
                                </v-chip>
                            </div>
                        </div>

                        <div class="text-body-2 text-medium-emphasis">
                            {{ item.institution }}
                            <span v-if="item.location"> · {{ item.location }}</span>
                        </div>

                        <div v-if="item.project" class="text-body-2 mt-1">
                            <span class="font-weight-medium text-high-emphasis">Final-Year Project:</span>
                            {{ item.project }}
                        </div>
                    </div>
                </v-timeline-item>
            </v-timeline>
        </div>
    </v-card>
</template>

<script setup>
const education = [
    {
        id: 'esprit',
        degree: 'Engineering Degree in Computer Science — Cloud & IT Architecture (ArcTIC)',
        institution: 'ESPRIT',
        location: 'Tunisia',
        period: 'In Progress',
        color: '#E53935',
        icon: 'mdi-school-outline',
    },
    {
        id: 'fsm',
        degree: 'National Bachelor’s in Computer Science — Software Engineering & Info Systems',
        institution: 'Faculty of Sciences of Monastir (FSM)',
        location: 'Monastir, Tunisia',
        period: '2021 – 2024',
        honors: 'Graduated with Honors',
        project:
            'Designed, implemented, and deployed a video conferencing platform with automated Google Meet capture, an async Whisper & LLM transcription/summarization pipeline, and DRM protection (DataSoil SA).',
        color: '#00ACC1',
        icon: 'mdi-school',
    },
]
</script>