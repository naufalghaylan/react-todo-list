import { useRef, useState } from 'react'

import './index.css'
import { Card, CardContent, CardFooter } from './components/ui/card'
import { ScrollArea } from './components/ui/scroll-area'
import toDoData from "./data/todo.data";
import TodoItem from "./components/TodoItem"
import { InputGroup, InputGroupAddon, InputGroupInput } from './components/ui/input-group';
import { PlusCircle } from 'lucide-react';
import { Separator } from './components/ui/separator';
import { Button } from './components/ui/button';
import { Select } from './components/ui/select';
import { Input } from './components/ui/input';



export type TToDo = {
  id: number
  title: string
  isDone: boolean
  createdAt: number
  updatedAt: number
}



function App() {
const inputRef = useRef(null);


const [todos, setTodos] = useState<TToDo[]>(toDoData.map(todo => ({ ...todo, isDone: todo.isDone ?? false })))

const toggleTodo = (id: number) => {
  setTodos(prev =>
    prev.map(todo =>
      todo.id === id
        ? { ...todo, isDone: !todo.isDone }
        : todo
    )
  )
}


const [newTodo, setNewTodo] = useState("")

const addTodo = () => {
  if (!newTodo.trim()) return

const newItem: TToDo = {
  id: Date.now(),
  title: newTodo,
  isDone: false,
  createdAt: Date.now(),
  updatedAt: Date.now()
}

  setTodos(prev => [...prev, newItem])

  setNewTodo("")
}

const [sort, setSort] = useState<"newest" | "oldest">("newest")

const [filter, setFilter] = useState<"all" | "active" | "completed">("all")


const [search, setSearch] = useState("")

const deleteTodo = (id: number) => {
  setTodos(prev => prev.filter(todo => todo.id !== id))
}
const processedTodos = todos
  .filter(todo => {
    if (filter === "active") return !todo.isDone
    if (filter === "completed") return todo.isDone
    return true
  })
  .filter(todo =>
    todo.title.toLowerCase().includes(search.toLowerCase())
  )
  .sort((a, b) => {
    if (sort === "newest") return b.createdAt - a.createdAt
    return a.createdAt - b.createdAt
  })

const filters = ["all", "active", "completed"] as const
const activeCount = todos.filter(todo => !todo.isDone).length
const clearCompleted = () => {
  setTodos(prev => prev.filter(todo => !todo.isDone))
}
const completedCount = todos.filter(todo => todo.isDone).length

const handleFocus = () => {
  if (inputRef.current) {
    inputRef.current.focus();
  }
}

const [editingId, setEditingId] = useState<number | null>(null)

const updateTitle = (id: number, newTitle: string) => {
  if (!newTitle.trim()) return

  setTodos(prev =>
    prev.map(todo =>
      todo.id === id
        ? {
            ...todo,
            title: newTitle,
            updatedAt: Date.now()
          }
        : todo
    )
  )
} 






  return (

    

    <>
    	<div className="relative flex h-48 md:h-72 items-center justify-center bg-[url(https://images.pexels.com/photos/459225/pexels-photo-459225.jpeg)] bg-cover">
        <div className="absolute inset-0 bg-purple-400/50"></div>
      </div>

      <section className="relative -mt-32 mx-auto w-full max-w-md md:max-w-lg px-4 flex flex-col gap-6">

        <h1 className="relative z-10 text-4xl text-white font-bold tracking-[.35em]" onClick={handleFocus}>
          T O D O
        </h1>
        
        <InputGroup className="w-full bg-white h-12">
          <InputGroupInput ref = {inputRef}
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") addTodo()
            }}
            placeholder="Create a new todo"
          />
          <InputGroupAddon onClick={addTodo} className="cursor-pointer">
            <PlusCircle size={20} className="hover:scale-120 transition-transform duration-200" />
          </InputGroupAddon>
        </InputGroup>

        

        <Card className="py-0 overflow-hidden gap-0">
          <Input
            type="text"
            placeholder="Search task..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white h-10 px-3 rounded-md"
          />

          
          <CardContent className="px-1.5 py-1.5 pb-0 pt-1.5">
            <ScrollArea className="h-72 md:h-80">
              {processedTodos.length > 0 ? (
                processedTodos.map(todo => (
                  <TodoItem
                    key={todo.id}
                    id={todo.id}
                    title={todo.title}
                    isDone={todo.isDone}
                    onToggle={toggleTodo}
                    onDelete={deleteTodo}
                    editingId={editingId}
                    setEditingId={setEditingId}
                    updateTitle={updateTitle}
                    createdAt={todo.createdAt}
                    updatedAt={todo.updatedAt}
                  />
                ))
              ) : (
                <div className="text-center text-sm text-gray-400 py-6">
                  No tasks found
                </div>
              )}
            </ScrollArea>
          </CardContent>

          <Separator />

          <CardFooter className="flex flex-col gap-4 py-4">
            {/* ROW 1 */}
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-3">

              <span className="text-sm text-gray-400">
                {activeCount} item{activeCount !== 1 && "s"} left
              </span>

              <div className="flex flex-wrap items-center gap-2">
                {filters.map((item) => (
                  <Button
                    key={item}
                    variant="ghost"
                    onClick={() => setFilter(item)}
                    className={
                      filter === item
                        ? "text-purple-600 font-semibold"
                        : "text-gray-400"
                    }
                  >
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                  </Button>
                ))}

                <select
                  value={sort}
                  onChange={(e) =>
                    setSort(e.target.value as "newest" | "oldest")
                  }
                  className="text-sm bg-transparent border rounded px-2 py-1"
                >
                  <option value="newest">Newest</option>
                  <option value="oldest">Oldest</option>
                </select>
              </div>
            </div>

            {/* ROW 2 */}
            {completedCount > 0 && (
              <div className="flex justify-end">
                <Button
                  variant="ghost"
                  onClick={clearCompleted}
                  className="text-gray-400 hover:text-red-500"
                >
                  Clear Completed
                </Button>
              </div>
            )}

          </CardFooter>

        </Card>


      </section>
    </>
  )
}

export default App
