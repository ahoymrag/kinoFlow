import { useState, useEffect } from 'react'
import { useSceneStore } from '../store/sceneStore'

export default function ReviewMode({ onBack, onEditScene }) {
  const scenes = useSceneStore(state => state.scenes)
  const deleteScene = useSceneStore(state => state.deleteScene)
  const reorderScenes = useSceneStore(state => state.reorderScenes)

  const [currentIdx, setCurrentIdx] = useState(0)
  const [draggedScene, setDraggedScene] = useState(null)

  const currentScene = scenes[currentIdx]

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        setCurrentIdx(prev => Math.max(0, prev - 1))
      } else if (e.key === 'ArrowRight') {
        setCurrentIdx(prev => Math.min(scenes.length - 1, prev + 1))
      } else if (e.key === 'Delete' || e.key === 'Backspace') {
        if (currentScene) {
          handleDelete(currentScene.id)
        }
      } else if (e.key === 'e' || e.key === 'E') {
        if (currentScene) {
          onEditScene(currentScene.id)
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [currentScene, scenes.length, onEditScene])

  const handleDelete = (sceneId) => {
    deleteScene(sceneId)
    if (currentIdx >= scenes.length - 1) {
      setCurrentIdx(Math.max(0, currentIdx - 1))
    }
  }

  const handleDragStart = (scene) => {
    setDraggedScene(scene)
  }

  const handleDragOver = (e) => {
    e.preventDefault()
  }

  const handleDrop = (targetScene) => {
    if (!draggedScene) return

    const draggedIdx = scenes.findIndex(s => s.id === draggedScene.id)
    const targetIdx = scenes.findIndex(s => s.id === targetScene.id)

    const newOrder = [...scenes]
    newOrder.splice(draggedIdx, 1)
    newOrder.splice(targetIdx, 0, draggedScene)

    reorderScenes(newOrder.map((s, idx) => ({ ...s, order: idx + 1 })))
    setDraggedScene(null)
  }

  return (
    <div className="review-mode">
      <div className="review-header">
        <button onClick={onBack} className="btn btn-secondary">← Back</button>
        <h2>Review Scenes</h2>
        <span className="scene-counter">{currentIdx + 1} / {scenes.length}</span>
      </div>

      <div className="review-container">
        {currentScene ? (
          <div className="review-viewer">
            <div className="scene-display">
              <div className="placeholder">
                Scene {currentScene.order}: {currentScene.notes || 'No description'}
              </div>
            </div>

            <div className="review-info">
              <h3>Scene {currentScene.order}</h3>
              <p><strong>Character:</strong> {currentScene.character || '—'}</p>
              <p><strong>Animation:</strong> {currentScene.animation || '—'}</p>
              <p><strong>Frame:</strong> {currentScene.frameTime.toFixed(2)}s</p>
              <p><strong>Camera:</strong> [{currentScene.camera.position.map(v => v.toFixed(2)).join(', ')}]</p>
              <p><strong>Notes:</strong> {currentScene.notes}</p>

              <div className="review-actions">
                <button onClick={() => onEditScene(currentScene.id)} className="btn btn-primary">Edit (E)</button>
                <button onClick={() => handleDelete(currentScene.id)} className="btn btn-danger">Delete (Del)</button>
              </div>
            </div>
          </div>
        ) : (
          <p>No scenes to review</p>
        )}

        <div className="scenes-strip">
          <h4>Drag to Reorder</h4>
          <div className="strip-container">
            {scenes.map(scene => (
              <div
                key={scene.id}
                draggable
                onDragStart={() => handleDragStart(scene)}
                onDragOver={handleDragOver}
                onDrop={() => handleDrop(scene)}
                className={`strip-item ${scene.id === currentScene?.id ? 'active' : ''}`}
                onClick={() => setCurrentIdx(scenes.findIndex(s => s.id === scene.id))}
              >
                <div className="strip-number">{scene.order}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="review-nav">
          <button
            onClick={() => setCurrentIdx(prev => Math.max(0, prev - 1))}
            disabled={currentIdx === 0}
            className="btn btn-secondary"
          >
            ← Prev
          </button>
          <button
            onClick={() => setCurrentIdx(prev => Math.min(scenes.length - 1, prev + 1))}
            disabled={currentIdx === scenes.length - 1}
            className="btn btn-secondary"
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  )
}
