<template>
    <button
        @click="$emit('toggle')"
        class="p-2 rounded-lg transition-colors duration-200 border"
        :class="[
            isDark 
                ? 'bg-gray-700 hover:bg-gray-600 text-yellow-300 border-gray-600' 
                : 'bg-gray-200 hover:bg-gray-300 text-gray-700 border-gray-300'
        ]"
        aria-label="Toggle dark mode"
    >
        <i v-if="isDark" class="fas fa-sun text-sm"></i>
        <i v-else class="fas fa-moon text-sm"></i>
    </button>
</template>

<script>
export default {
    name: 'ThemeToggle',
    props: {
        isDark: Boolean
    },
    emits: ['toggle']
}
</script>