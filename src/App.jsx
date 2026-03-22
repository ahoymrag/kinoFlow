import { useState } from 'react'
import SceneLibrary from './components/SceneLibrary'
import CreationMode from './modes/CreationMode'
import ReviewMode from './modes/ReviewMode'
import ExportMode from './modes/ExportMode'
import { useSceneStore } from './store/sceneStore'

export default function App() {
  const [currentMode, setCurrentMode] = useState('library') // library, creation, review, export
  const [selectedSceneId, setSelectedSceneId] = useState(null)

  const handleCreateScene = () => {
    setCurrentMode('creation')
    setSelectedSceneId(null)
  }

  const handleEditScene = (sceneId) => {
    setCurrentMode('creation')
    setSelectedSceneId(sceneId)
  }

  const handleBackToLibrary = () => {
    setCurrentMode('library')
    setSelectedSceneId(null)
  }

  return (
    <div className="app">
      {currentMode === 'library' && (
        <SceneLibrary
          onCreateScene={handleCreateScene}
          onEditScene={handleEditScene}
          onReviewMode={() => setCurrentMode('review')}
          onExportMode={() => setCurrentMode('export')}
        />
      )}

      {currentMode === 'creation' && (
        <CreationMode
          sceneId={selectedSceneId}
          onBack={handleBackToLibrary}
        />
      )}

      {currentMode === 'review' && (
        <ReviewMode
          onBack={handleBackToLibrary}
          onEditScene={handleEditScene}
        />
      )}

      {currentMode === 'export' && (
        <ExportMode
          onBack={handleBackToLibrary}
        />
      )}
    </div>
  )
}
