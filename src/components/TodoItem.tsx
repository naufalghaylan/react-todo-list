type TodoItemProps = {
  id: number
  title: string
  isDone: boolean
  createdAt: number
  updatedAt: number
  onToggle: (id: number) => void
  onDelete: (id: number) => void
  editingId: number | null
  setEditingId: (id: number | null) => void
  updateTitle: (id: number, newTitle: string) => void
}

function TodoItem({
  id,
  title,
  isDone,
  createdAt,
  updatedAt,
  onToggle,
  onDelete,
  editingId,
  setEditingId,
  updateTitle
}: TodoItemProps) {

  const isEditing = editingId === id

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleString()
  }

  return (
    <div className="group flex items-start justify-between p-4 border-b">

      {/* LEFT SIDE */}
      <div className="flex gap-3 flex-1">

        <input
          type="checkbox"
          checked={isDone}
          onChange={() => onToggle(id)}
          className="mt-1"
        />

        <div className="flex flex-col flex-1">

          {isEditing ? (
            <input
              defaultValue={title}
              autoFocus
              className="bg-transparent outline-none border-b w-full"
              onBlur={(e) => {
                updateTitle(id, e.target.value)
                setEditingId(null)
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  updateTitle(id, (e.target as HTMLInputElement).value)
                  setEditingId(null)
                }
              }}
            />
          ) : (
            <span
              onDoubleClick={() => setEditingId(id)}
              className={`cursor-pointer font-medium ${
                isDone ? "line-through text-gray-400" : ""
              }`}
            >
              {title}
            </span>
          )}

          {/* DATE ROW */}
          <div className="text-xs text-gray-400 flex gap-4 mt-1">
            <span>📅 {formatDate(createdAt)}</span>
            <span>⏱ {formatDate(updatedAt)}</span>
          </div>

        </div>
      </div>

      {/* DELETE BUTTON */}
      <button
        onClick={() => onDelete(id)}
        className="opacity-0 group-hover:opacity-100 transition text-gray-400 hover:text-red-500 mt-1"
      >
        ✕
      </button>

    </div>
  )
}

export default TodoItem