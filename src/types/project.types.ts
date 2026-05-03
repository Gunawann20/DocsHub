import { ProjectRole, UserRole } from '@prisma/client';

export interface ProjectDTO {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  category: string | null;
  icon: string | null;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProjectListItemDTO extends ProjectDTO {
  _count: {
    versions: number;
    members: number;
  };
}

export interface ProjectMemberDTO {
  userId: string;
  projectId: string;
  role: ProjectRole;
  user: {
    id: string;
    name: string;
    email: string;
  };
}

export interface ProjectVersionDTO {
  id: string;
  version: string;
  releaseDate: Date | null;
  createdAt: Date;
}

export interface ProjectDetailDTO extends ProjectDTO {
  versions: ProjectVersionDTO[];
  members: ProjectMemberDTO[];
}
