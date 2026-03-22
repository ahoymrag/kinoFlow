import { useState } from 'react'
import { useSceneStore } from '../store/sceneStore'

export default function ExportMode({ onBack }) {
  const scenes = useSceneStore(state => state.scenes)
  const [exportFormat, setExportFormat] = useState('pdf')
  const [panelsPerPage, setPanelsPerPage] = useState(6)
  const [isExporting, setIsExporting] = useState(false)

  const handleExport = async () => {
    setIsExporting(true)
    try {
      // TODO: Implement actual export logic
      console.log(`Exporting ${scenes.length} scenes as ${exportFormat}`)
      alert(`Export as ${exportFormat} would render all ${scenes.length} scenes`)
    } finally {
      setIsExporting(false)
    }
  }

  return (
    <div className="export-mode">
      <div className="export-header">
        <button onClick={onBack} className="btn btn-secondary">← Back</button>
        <h2>Export Storyboard</h2>
      </div>

      <div className="export-container">
        <div className="export-preview">
          <h3>Preview ({scenes.length} scenes)</h3>
          <div className="preview-grid">
            {scenes.map(scene => (
              <div key={scene.id} className="preview-cell">
                <div className="preview-placeholder">
                  Scene {scene.order}
                </div>
                <p className="preview-label">{scene.notes.substring(0, 30)}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="export-settings">
          <div className="control-section">
            <label>Export Format</label>
            <select value={exportFormat} onChange={e => setExportFormat(e.target.value)}>
              <option value="pdf">PDF (A4 Storyboard)</option>
              <option value="png-grid">PNG Grid</option>
              <option value="video">Video Animatic</option>
              <option value="markdown">Markdown + Images</option>
            </select>
          </div>

          {exportFormat === 'pdf' && (
            <div className="control-section">
              <label>Panels per Page</label>
              <select value={panelsPerPage} onChange={e => setPanelsPerPage(parseInt(e.target.value))}>
                <option value="4">4</option>
                <option value="6">6</option>
                <option value="8">8</option>
                <option value="12">12</option>
              </select>
            </div>
          )}

          <div className="export-stats">
            <p>Total Scenes: <strong>{scenes.length}</strong></p>
            {exportFormat === 'pdf' && (
              <p>Expected Pages: <strong>{Math.ceil(scenes.length / panelsPerPage)}</strong></p>
            )}
          </div>

          <button
            onClick={handleExport}
            disabled={isExporting || scenes.length === 0}
            className="btn btn-primary btn-large"
          >
            {isExporting ? 'Exporting...' : `Export as ${exportFormat.toUpperCase()}`}
          </button>
        </div>
      </div>
    </div>
  )
}
