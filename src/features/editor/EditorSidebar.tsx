'use client';

import React, { useState } from 'react';
import { useEditorStore, Section, WebsiteTheme } from '@/store/useEditorStore';
import { 
  Palette, 
  Settings, 
  Layers, 
  Download, 
  RotateCcw, 
  RotateCw, 
  ChevronLeft, 
  Save, 
  Plus, 
  Trash2, 
  MoveUp, 
  MoveDown,
  Edit2
} from 'lucide-react';
import { exportToHtml, exportToReactComponent, exportToNextJsProject, exportToJson } from '@/utils/exportEngine';

interface EditorSidebarProps {
  onBackToDashboard: () => void;
}

export default function EditorSidebar({ onBackToDashboard }: EditorSidebarProps) {
  const { 
    project, 
    updateTheme, 
    updateNavigation, 
    updateSection, 
    reorderSections,
    addSection,
    deleteSection,
    undo, 
    redo,
    history,
    historyIndex
  } = useEditorStore();

  const [activeTab, setActiveTab] = useState<'theme' | 'sections' | 'export'>('sections');
  const [editingSectionId, setEditingSectionId] = useState<string | null>(null);

  if (!project) return null;
  const { theme, navigation, sections } = project.layout;

  const handleExportHtml = () => {
    const htmlCode = exportToHtml(project.layout);
    const blob = new Blob([htmlCode], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${project.name.toLowerCase().replace(/\s+/g, '-')}-website.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportReact = () => {
    const reactCode = exportToReactComponent(project.layout);
    const blob = new Blob([reactCode], { type: 'text/javascript' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${navigation.logo.replace(/\s+/g, '')}Page.tsx`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportNext = async () => {
    await exportToNextJsProject(project.layout);
  };

  const selectedSection = sections.find(s => s.id === editingSectionId);

  return (
    <aside className="w-96 border-r border-white/8 bg-bg-dark flex flex-col h-full z-20 overflow-y-auto">
      {/* Sidebar Header */}
      <div className="p-4 border-b border-white/5 flex items-center justify-between">
        <button
          onClick={onBackToDashboard}
          className="flex items-center gap-1.5 text-xs font-semibold text-zinc-400 hover:text-white transition-colors cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" />
          Dashboard
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={undo}
            disabled={historyIndex <= 0}
            className="p-1.5 rounded-lg hover:bg-white/5 text-zinc-400 hover:text-white disabled:opacity-30 cursor-pointer"
            title="Undo"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
          <button
            onClick={redo}
            disabled={historyIndex >= history.length - 1}
            className="p-1.5 rounded-lg hover:bg-white/5 text-zinc-400 hover:text-white disabled:opacity-30 cursor-pointer"
            title="Redo"
          >
            <RotateCw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/5 bg-white/1">
        <button
          onClick={() => { setActiveTab('sections'); setEditingSectionId(null); }}
          className={`flex-1 py-3 text-xs font-extrabold border-b-2 flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${activeTab === 'sections' ? 'border-accent-purple text-white bg-white/1' : 'border-transparent text-zinc-400 hover:text-white'}`}
        >
          <Layers className="h-4 w-4" />
          Sections
        </button>
        <button
          onClick={() => { setActiveTab('theme'); setEditingSectionId(null); }}
          className={`flex-1 py-3 text-xs font-extrabold border-b-2 flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${activeTab === 'theme' ? 'border-accent-purple text-white bg-white/1' : 'border-transparent text-zinc-400 hover:text-white'}`}
        >
          <Palette className="h-4 w-4" />
          Theme
        </button>
        <button
          onClick={() => { setActiveTab('export'); setEditingSectionId(null); }}
          className={`flex-1 py-3 text-xs font-extrabold border-b-2 flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${activeTab === 'export' ? 'border-accent-purple text-white bg-white/1' : 'border-transparent text-zinc-400 hover:text-white'}`}
        >
          <Download className="h-4 w-4" />
          Export
        </button>
      </div>

      {/* Main Sidebar Panel Content */}
      <div className="flex-1 p-6 space-y-6">
        {editingSectionId && selectedSection ? (
          // Inner Section Editor UI
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-white text-sm">Edit Section: {selectedSection.type.toUpperCase()}</h3>
              <button
                onClick={() => setEditingSectionId(null)}
                className="text-xs font-semibold text-primary-400 hover:text-primary-300"
              >
                Back to Sections
              </button>
            </div>

            <div className="space-y-4 pt-2">
              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-2">Section Title</label>
                <input
                  type="text"
                  className="w-full rounded-lg px-3 py-2 text-sm glass-input"
                  value={selectedSection.title}
                  onChange={(e) => updateSection(selectedSection.id, { title: e.target.value })}
                />
              </div>

              {selectedSection.subtitle !== undefined && (
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-2">Subtitle / Description</label>
                  <textarea
                    rows={3}
                    className="w-full rounded-lg px-3 py-2 text-sm glass-input"
                    value={selectedSection.subtitle}
                    onChange={(e) => updateSection(selectedSection.id, { subtitle: e.target.value })}
                  />
                </div>
              )}

              {selectedSection.ctaText !== undefined && (
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-2">CTA Button Text</label>
                  <input
                    type="text"
                    className="w-full rounded-lg px-3 py-2 text-sm glass-input"
                    value={selectedSection.ctaText}
                    onChange={(e) => updateSection(selectedSection.id, { ctaText: e.target.value })}
                  />
                </div>
              )}

              {/* Layout Styles Selector */}
              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-2">Layout Style</label>
                <select
                  className="w-full rounded-lg px-3 py-2 text-sm bg-bg-card border border-white/10 text-white"
                  value={selectedSection.layoutStyle}
                  onChange={(e: any) => updateSection(selectedSection.id, { layoutStyle: e.target.value })}
                >
                  <option value="grid">Grid Layout</option>
                  <option value="split">Split Layout</option>
                  <option value="card">Card Layout</option>
                  <option value="stack">Stack Layout</option>
                </select>
              </div>

              {/* Hero Specific Badge & Image */}
              {selectedSection.type === 'hero' && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 mb-2">Hero Badge</label>
                    <input
                      type="text"
                      className="w-full rounded-lg px-3 py-2 text-sm glass-input"
                      value={selectedSection.content.heroBadge || ''}
                      onChange={(e) => updateSection(selectedSection.id, { content: { heroBadge: e.target.value } })}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 mb-2">Hero Image URL</label>
                    <input
                      type="text"
                      className="w-full rounded-lg px-3 py-2 text-sm glass-input"
                      value={selectedSection.content.imageSrc || ''}
                      onChange={(e) => updateSection(selectedSection.id, { content: { imageSrc: e.target.value } })}
                    />
                  </div>
                </>
              )}

              {/* Footer Specific copyright */}
              {selectedSection.type === 'footer' && (
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-2">Copyright Line</label>
                  <input
                    type="text"
                    className="w-full rounded-lg px-3 py-2 text-sm glass-input"
                    value={selectedSection.content.copyright || ''}
                    onChange={(e) => updateSection(selectedSection.id, { content: { copyright: e.target.value } })}
                  />
                </div>
              )}
            </div>
          </div>
        ) : (
          <>
            {activeTab === 'sections' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-white text-sm">Website Sections</h3>
                  <button
                    onClick={() => addSection({
                      type: 'features',
                      title: 'New Section Title',
                      subtitle: 'Add subtitle here.',
                      layoutStyle: 'grid',
                      content: { items: [{ title: 'Feature One', description: 'Describe feature' }] }
                    })}
                    className="flex items-center gap-1 px-2.5 py-1 rounded bg-primary-600 hover:bg-primary-500 text-xs font-bold text-white transition-colors"
                  >
                    <Plus className="h-3 w-3" /> Add
                  </button>
                </div>

                <div className="space-y-2">
                  {sections.map((sec, idx) => (
                    <div
                      key={sec.id}
                      className="flex items-center justify-between p-3.5 rounded-xl border border-white/5 bg-white/1 hover:bg-white/3 transition-colors"
                    >
                      <div>
                        <p className="text-sm font-semibold text-white capitalize">{sec.type}</p>
                        <p className="text-xs text-gray-500 truncate max-w-37.5">{sec.title}</p>
                      </div>
                      
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => setEditingSectionId(sec.id)}
                          className="p-1 rounded hover:bg-white/5 text-gray-400 hover:text-white"
                          title="Edit Details"
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => deleteSection(sec.id)}
                          className="p-1 rounded hover:bg-red-500/10 text-red-400 hover:text-red-350"
                          title="Delete Section"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'theme' && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-white text-sm mb-4">Color Palette</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-400 mb-1.5">Primary Theme Color</label>
                      <div className="flex gap-2">
                        <input
                          type="color"
                          className="h-9 w-12 rounded border border-white/10 bg-transparent cursor-pointer"
                          value={theme.primary}
                          onChange={(e) => updateTheme({ primary: e.target.value })}
                        />
                        <input
                          type="text"
                          className="flex-1 rounded-lg px-3 py-1.5 text-xs glass-input"
                          value={theme.primary}
                          onChange={(e) => updateTheme({ primary: e.target.value })}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-400 mb-1.5">Secondary Theme Color</label>
                      <div className="flex gap-2">
                        <input
                          type="color"
                          className="h-9 w-12 rounded border border-white/10 bg-transparent cursor-pointer"
                          value={theme.secondary}
                          onChange={(e) => updateTheme({ secondary: e.target.value })}
                        />
                        <input
                          type="text"
                          className="flex-1 rounded-lg px-3 py-1.5 text-xs glass-input"
                          value={theme.secondary}
                          onChange={(e) => updateTheme({ secondary: e.target.value })}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-400 mb-1.5">Background Color</label>
                      <div className="flex gap-2">
                        <input
                          type="color"
                          className="h-9 w-12 rounded border border-white/10 bg-transparent cursor-pointer"
                          value={theme.background}
                          onChange={(e) => updateTheme({ background: e.target.value })}
                        />
                        <input
                          type="text"
                          className="flex-1 rounded-lg px-3 py-1.5 text-xs glass-input"
                          value={theme.background}
                          onChange={(e) => updateTheme({ background: e.target.value })}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-white text-sm mb-4">Typography</h3>
                  <label className="block text-xs font-semibold text-gray-400 mb-1.5">Font Family</label>
                  <select
                    className="w-full rounded-lg px-3 py-2 text-sm bg-bg-card border border-white/10 text-white"
                    value={theme.fontFamily}
                    onChange={(e) => updateTheme({ fontFamily: e.target.value })}
                  >
                    <option value="Inter">Inter (Sans-Serif)</option>
                    <option value="Outfit">Outfit (Round Geometric)</option>
                    <option value="Roboto">Roboto (Neo-Grotesque)</option>
                    <option value="Playfair Display">Playfair Display (Serif)</option>
                  </select>
                </div>
              </div>
            )}

            {activeTab === 'export' && (
              <div className="space-y-4">
                <h3 className="font-bold text-white text-sm mb-4">Export Code & Files</h3>
                
                <button
                  onClick={handleExportHtml}
                  className="w-full flex items-center justify-between p-4 rounded-xl border border-white/5 bg-white/1 hover:bg-white/4 transition-all hover:-translate-y-0.5"
                >
                  <div className="text-left">
                    <p className="text-sm font-semibold text-white">Export Static HTML/CSS</p>
                    <p className="text-xs text-gray-500">Single compiled page with Tailwind CDN.</p>
                  </div>
                  <Download className="h-4 w-4 text-primary-400" />
                </button>

                <button
                  onClick={handleExportReact}
                  className="w-full flex items-center justify-between p-4 rounded-xl border border-white/5 bg-white/1 hover:bg-white/4 transition-all hover:-translate-y-0.5"
                >
                  <div className="text-left">
                    <p className="text-sm font-semibold text-white">Export React Component</p>
                    <p className="text-xs text-gray-500">Type-safe TSX file containing all sections.</p>
                  </div>
                  <Download className="h-4 w-4 text-primary-400" />
                </button>

                <button
                  onClick={handleExportNext}
                  className="w-full flex items-center justify-between p-4 rounded-xl border border-white/5 bg-white/1 hover:bg-white/4 transition-all hover:-translate-y-0.5"
                >
                  <div className="text-left">
                    <p className="text-sm font-semibold text-white">Export Next.js Project</p>
                    <p className="text-xs text-gray-500">ZIP download of complete app files.</p>
                  </div>
                  <Download className="h-4 w-4 text-primary-400" />
                </button>

                <button
                  onClick={() => exportToJson(project.layout)}
                  className="w-full flex items-center justify-between p-4 rounded-xl border border-white/5 bg-white/1 hover:bg-white/4 transition-all hover:-translate-y-0.5"
                >
                  <div className="text-left">
                    <p className="text-sm font-semibold text-white">Download JSON Configuration</p>
                    <p className="text-xs text-gray-500">Save site configuration metadata.</p>
                  </div>
                  <Download className="h-4 w-4 text-primary-400" />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </aside>
  );
}
