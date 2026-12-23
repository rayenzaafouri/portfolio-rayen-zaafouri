<template>
    <div class="mx-auto my-8" style="max-width: 800px">
        <v-row dense>
            <v-col v-for="item in ctas" :key="item.to" cols="12" sm="4">
                <v-card :to="item.to" rounded="0" elevation="2" hover class="h-100 d-flex flex-column pa-5"
                    :style="`border-top: 3px solid ${item.color}`">
                    <v-avatar :color="item.color" variant="tonal" rounded="0" size="44" class="mb-4">
                        <v-icon :icon="item.icon" size="22" />
                    </v-avatar>

                    <div class="text-subtitle-1 font-weight-bold mb-1">
                        {{ item.title }}
                    </div>

                    <p class="text-body-2 text-medium-emphasis mb-4 flex-grow-1">
                        {{ item.description }}
                    </p>

                    <div class="d-flex align-center ga-1 text-body-2 font-weight-medium mt-auto"
                        :style="`color: ${item.color}`">
                        {{ item.action }}
                        <v-icon icon="mdi-arrow-right" size="16" />
                    </div>
                </v-card>
            </v-col>
        </v-row>
    </div>
</template>

<script setup>
const ctas = [
    {
        to: '/projects',
        title: 'Projects',
        description:
            'OpenStack Flamingo IaaS, Kubernetes CI/CD pipelines, and observability stacks built with Prometheus & Grafana.',
        action: 'Browse my projects',
        icon: 'mdi-code-block-braces',
        color: '#3B82F6',
    },
    {
        to: '/lab',
        title: 'Engineering Lab',
        description:
            'Self-hosted experiments, Side projects, hardware tinkering, and things I built just to see how they work (from automotive CAN-bus reverse-engineering to custom Linux kernels and self-hosted tools).',
        action: 'Explore my lab',
        icon: 'mdi-test-tube',
        color: '#8B5CF6',
    },
    {
        to: '/cv',
        title: 'Experience',
        description:
            "Internships, education, certifications, and more..",
        action: 'See my experience',
        icon: 'mdi-briefcase-outline',
        color: '#10B981',
    },
]
</script>