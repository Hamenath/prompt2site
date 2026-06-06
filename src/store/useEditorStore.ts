import { create } from 'zustand';

export interface SectionContent {
  heroBadge?: string;
  imageSrc?: string;
  items?: Array<{ title: string; description: string; icon?: string }>;
  testimonials?: Array<{ name: string; role: string; comment: string; rating?: number }>;
  plans?: Array<{ name: string; price: string; features: string[]; isPopular?: boolean }>;
  questions?: Array<{ question: string; answer: string }>;
  copyright?: string;
}

export interface Section {
  id: string;
  type: 'hero' | 'features' | 'showcase' | 'testimonials' | 'pricing' | 'faq' | 'footer';
  title: string;
  subtitle?: string;
  layoutStyle: 'grid' | 'split' | 'card' | 'stack';
  ctaText?: string;
  ctaLink?: string;
  content: SectionContent;
}

export interface WebsiteTheme {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
  fontFamily: string;
}

export interface Navigation {
  logo: string;
  links: Array<{ label: string; href: string }>;
}

export interface ProjectLayout {
  theme: WebsiteTheme;
  navigation: Navigation;
  sections: Section[];
}

export interface Project {
  id: string;
  name: string;
  industry: string;
  style: string;
  palette: string;
  layout: ProjectLayout;
  createdAt?: string;
  updatedAt?: string;
}

interface EditorState {
  project: Project | null;
  history: ProjectLayout[];
  historyIndex: number;
  
  setProject: (project: Project) => void;
  updateTheme: (theme: Partial<WebsiteTheme>) => void;
  updateNavigation: (nav: Partial<Navigation>) => void;
  updateSection: (sectionId: string, updated: Partial<Section>) => void;
  reorderSections: (startIndex: number, endIndex: number) => void;
  addSection: (section: Omit<Section, 'id'>) => void;
  deleteSection: (sectionId: string) => void;
  
  undo: () => void;
  redo: () => void;
  pushHistory: (layout: ProjectLayout) => void;
}

export const useEditorStore = create<EditorState>((set, get) => ({
  project: null,
  history: [],
  historyIndex: -1,

  setProject: (project) => {
    set({
      project,
      history: [project.layout],
      historyIndex: 0
    });
  },

  updateTheme: (newTheme) => {
    const { project } = get();
    if (!project) return;

    const updatedLayout = {
      ...project.layout,
      theme: { ...project.layout.theme, ...newTheme }
    };

    set({
      project: { ...project, layout: updatedLayout }
    });
    get().pushHistory(updatedLayout);
  },

  updateNavigation: (newNav) => {
    const { project } = get();
    if (!project) return;

    const updatedLayout = {
      ...project.layout,
      navigation: { ...project.layout.navigation, ...newNav }
    };

    set({
      project: { ...project, layout: updatedLayout }
    });
    get().pushHistory(updatedLayout);
  },

  updateSection: (sectionId, updatedSection) => {
    const { project } = get();
    if (!project) return;

    const updatedSections = project.layout.sections.map((sec) => {
      if (sec.id === sectionId) {
        return { 
          ...sec, 
          ...updatedSection,
          content: { ...sec.content, ...updatedSection.content }
        };
      }
      return sec;
    });

    const updatedLayout = {
      ...project.layout,
      sections: updatedSections
    };

    set({
      project: { ...project, layout: updatedLayout }
    });
    get().pushHistory(updatedLayout);
  },

  reorderSections: (startIndex, endIndex) => {
    const { project } = get();
    if (!project) return;

    const result = Array.from(project.layout.sections);
    const [removed] = result.splice(startIndex, 1);
    result.splice(endIndex, 0, removed);

    const updatedLayout = {
      ...project.layout,
      sections: result
    };

    set({
      project: { ...project, layout: updatedLayout }
    });
    get().pushHistory(updatedLayout);
  },

  addSection: (section) => {
    const { project } = get();
    if (!project) return;

    const newSection: Section = {
      ...section,
      id: 'section-' + Math.random().toString(36).substr(2, 9),
    };

    const updatedLayout = {
      ...project.layout,
      sections: [...project.layout.sections, newSection]
    };

    set({
      project: { ...project, layout: updatedLayout }
    });
    get().pushHistory(updatedLayout);
  },

  deleteSection: (sectionId) => {
    const { project } = get();
    if (!project) return;

    const updatedLayout = {
      ...project.layout,
      sections: project.layout.sections.filter((s) => s.id !== sectionId)
    };

    set({
      project: { ...project, layout: updatedLayout }
    });
    get().pushHistory(updatedLayout);
  },

  pushHistory: (layout) => {
    const { history, historyIndex } = get();
    const newHistory = history.slice(0, historyIndex + 1);
    set({
      history: [...newHistory, layout],
      historyIndex: newHistory.length
    });
  },

  undo: () => {
    const { history, historyIndex, project } = get();
    if (historyIndex > 0 && project) {
      const prevLayout = history[historyIndex - 1];
      set({
        project: { ...project, layout: prevLayout },
        historyIndex: historyIndex - 1
      });
    }
  },

  redo: () => {
    const { history, historyIndex, project } = get();
    if (historyIndex < history.length - 1 && project) {
      const nextLayout = history[historyIndex + 1];
      set({
        project: { ...project, layout: nextLayout },
        historyIndex: historyIndex + 1
      });
    }
  }
}));
