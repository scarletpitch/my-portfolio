import ProjectService from '../services/ProjectService';
import type { Project } from '../models/Project';

export default class ProjectController {
  static async fetchProjects(): Promise<Project[]> {
    return await ProjectService.getProjects();
  }
}
