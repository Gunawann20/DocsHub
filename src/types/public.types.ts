export interface PublicProjectDTO {
  id: string;
  title: string;
  description: string;
  slug: string;
  icon: string;
  iconColor: string;
  iconBg: string;
  firstPageSlug: string;
  latestVersion: string;
  links: {
    title: string;
    slug: string;
  }[];
}

export interface PublicDocumentationDTO {
  project: {
    id: string;
    name: string;
    slug: string;
    description: string | null;
  };
  version: {
    id: string;
    version: string;
    status: string;
  };
  structure: any[];
  currentPage: {
    id: string;
    title: string;
    slug: string;
    content: string | null;
    updatedAt: Date | string;
    metaDescription?: string | null;
  } | null;
  allVersions: {
    id: string;
    version: string;
    createdAt: Date | string;
  }[];
}
