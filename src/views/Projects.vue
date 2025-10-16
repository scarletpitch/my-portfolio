<template>
  <div>
    <h1>Projects Page</h1>
    <ul>
      <li v-for="project in projects" :key="project.id">{{ project.name }}</li>
    </ul>
  </div>
</template>

<script lang="ts">
import { defineComponent, onMounted, ref } from 'vue';
import ProjectService from '../services/ProjectService';

interface Project {
  id: number;
  name: string;
}

export default defineComponent({
  name: 'Projects',
  setup() {
    const projects = ref<Project[]>([]);

    onMounted(async () => {
      projects.value = await ProjectService.getProjects();
    });

    return { projects };
  },
});
</script>
