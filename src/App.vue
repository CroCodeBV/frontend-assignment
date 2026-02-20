<script setup lang="ts">
import { ref, onMounted } from "vue";
import type { Issue } from "./types";
import { apiClient } from "./data/apiClient";

// Example: Fetch issues from API client
const issues = ref<Issue[]>([]);
const loading = ref(false);

const loadIssues = async () => {
  loading.value = true;
  try {
    issues.value = await apiClient.getIssues();
    console.log("Loaded issues:", issues.value);
  } catch (error) {
    console.error("Failed to load issues:", error);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  loadIssues();
});
</script>

<template>
  <div>
    <h1>Issue Tracker</h1>

    <p v-if="loading">Loading...</p>
    <p v-else>Loaded {{ issues.length }} issues (check console)</p>

    <!-- Your implementation here -->
  </div>
</template>

<style scoped>
/* Add any additional styles if needed */
</style>
