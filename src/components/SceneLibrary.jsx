import { useSceneStore } from '../store/sceneStore'

export default function SceneLibrary({
  onCreateScene,
  onEditScene,
  onReviewMode,
  onExportMode
}) {
  const scenes = useSceneStore(state => state.scenes)

  return (
    <div className="scene-library">
      <header className="library-header">
        <h1>kinoFlow</h1>
        <div className="library-controls">
          <button onClick={onCreateScene} className="btn btn-primary">
            + New Scene
          </button>
          <button onClick={onReviewMode} className="btn btn-secondary" disabled={scenes.length === 0}>
            Review
          </button>
          <button onClick={onExportMode} className="btn btn-secondary" disabled={scenes.length === 0}>
            Export
          </button>
        </div>
      </header>

      <div className="scenes-list">
        {scenes.length === 0 ? (
          <p className="empty-state">No scenes yet. Create your first scene to begin.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Order</th>
                <th>Scene</th>
                <th>Character</th>
                <th>Animation</th>
                <th>Notes</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {scenes.map(scene => (
                <tr key={scene.id}>
                  <td>{scene.order}</td>
                  <td>Scene {scene.order}</td>
                  <td>{scene.character || '—'}</td>
                  <td>{scene.animation || '—'}</td>
                  <td className="truncate">{scene.notes || '—'}</td>
                  <td>
                    <button onClick={() => onEditScene(scene.id)} className="btn btn-small">
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
