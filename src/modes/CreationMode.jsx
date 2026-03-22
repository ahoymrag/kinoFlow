import { useEffect, useState } from 'react'
import { useSceneStore } from '../store/sceneStore'
import Scene3D from '../components/Scene3D'

export default function CreationMode({ sceneId, onBack }) {
  const getScene = useSceneStore(state => state.getScene)
  const saveScene = useSceneStore(state => state.saveScene)
  const [scene, setScene] = useState(null)
  const [character, setCharacter] = useState(null)
  const [animation, setAnimation] = useState(null)
  const [frameTime, setFrameTime] = useState(0)
  const [cameraPos, setCameraPos] = useState([0, 1.7, 5])
  const [notes, setNotes] = useState('')

  useEffect(() => {
    if (sceneId) {
      const existing = getScene(sceneId)
      if (existing) {
        setScene(existing)
        setCharacter(existing.character)
        setAnimation(existing.animation)
        setFrameTime(existing.frameTime)
        setCameraPos(existing.camera.position)
        setNotes(existing.notes)
      }
    } else {
      setScene({ id: null, order: null })
    }
  }, [sceneId, getScene])

  const handleSave = () => {
    const sceneData = {
      id: scene.id,
      order: scene.order,
      character,
      animation,
      frameTime,
      camera: { position: cameraPos, lookAt: [0, 1.7, 0] },
      notes
    }
    saveScene(sceneData)
    onBack()
  }

  return (
    <div className="creation-mode">
      <div className="creation-header">
        <button onClick={onBack} className="btn btn-secondary">← Back</button>
        <h2>{sceneId ? `Edit Scene ${scene?.order}` : 'Create New Scene'}</h2>
        <button onClick={handleSave} className="btn btn-primary">Save Scene</button>
      </div>

      <div className="creation-container">
        <div className="creation-viewport">
          {/* 3D Scene will be rendered here */}
          <div style={{ width: '100%', height: '100%', background: '#222', borderRadius: '8px' }}>
            <p style={{ color: '#666', textAlign: 'center', paddingTop: '40%' }}>3D Viewport (TODO)</p>
          </div>
        </div>

        <div className="creation-controls">
          <div className="control-section">
            <label>Character Model</label>
            <input
              type="text"
              placeholder="character.glb"
              value={character || ''}
              onChange={e => setCharacter(e.target.value)}
            />
          </div>

          <div className="control-section">
            <label>Animation</label>
            <input
              type="text"
              placeholder="animation.glb"
              value={animation || ''}
              onChange={e => setAnimation(e.target.value)}
            />
          </div>

          <div className="control-section">
            <label>Frame Time: {frameTime.toFixed(2)}s</label>
            <input
              type="range"
              min="0"
              max="10"
              step="0.1"
              value={frameTime}
              onChange={e => setFrameTime(parseFloat(e.target.value))}
            />
          </div>

          <div className="control-section">
            <label>Camera Position</label>
            <div className="camera-inputs">
              <input
                type="number"
                step="0.1"
                value={cameraPos[0]}
                onChange={e => setCameraPos([parseFloat(e.target.value), cameraPos[1], cameraPos[2]])}
                placeholder="X"
              />
              <input
                type="number"
                step="0.1"
                value={cameraPos[1]}
                onChange={e => setCameraPos([cameraPos[0], parseFloat(e.target.value), cameraPos[2]])}
                placeholder="Y"
              />
              <input
                type="number"
                step="0.1"
                value={cameraPos[2]}
                onChange={e => setCameraPos([cameraPos[0], cameraPos[1], parseFloat(e.target.value)])}
                placeholder="Z"
              />
            </div>
          </div>

          <div className="control-section">
            <label>Notes / Camera Specs</label>
            <textarea
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="e.g., Wide establishing shot, early morning light"
              rows="5"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
