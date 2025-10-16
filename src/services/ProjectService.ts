import type { Project } from '../models/Project';

const mockProjects: Project[] = [
  { id: 1, name: 'Project A' },
  { id: 2, name: 'Project B' },
];

export default {
  async getProjects(): Promise<Project[]> {
    // simulate API call
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockProjects), 500);
    });
  },
};
