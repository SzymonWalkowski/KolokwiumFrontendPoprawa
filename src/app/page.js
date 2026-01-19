'use client'

import { useState } from 'react'
import { useTodos } from '@/hooks/useTodos'
import { useTaskContext } from '@/context/TaskContext'
import Link from 'next/link'

export default function Home() {
    const { data, loading } = useTodos()
    const { increment } = useTaskContext()
    const [filter, setFilter] = useState('')
    const [completedIds, setCompletedIds] = useState([])

    const filteredTasks = data.filter((task) =>
        task.title.toLowerCase().includes(filter.toLowerCase())
    )

    const handleComplete = (id) => {
        if (completedIds.includes(id)) return

        increment()
        setCompletedIds([...completedIds, id])
    }

    if (loading) {
        return <div className="max-w-md mx-auto p-4">Ładowanie...</div>
    }

    return (
        <main className="max-w-md mx-auto p-4 mt-10">
            <h1 className="text-xl font-bold mb-4">Lista Zadań</h1>

            <div className="mb-4">
                <Link href="/stats" className="underline">
                    Idź do Statystyk
                </Link>
            </div>

            <input
                type="text"
                placeholder="Filtruj zadania..."
                className="border p-2 w-full mb-4"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
            />

            <ul className="flex flex-col gap-2">
                {filteredTasks.map((task) => {
                    const isCompleted = completedIds.includes(task.id)

                    return (
                        <li key={task.id} className="flex justify-between items-center border-b pb-2">
                            <span className="mr-2">{task.title}</span>
                            <button
                                onClick={() => handleComplete(task.id)}
                                disabled={isCompleted}
                                className={`border px-2 py-1 whitespace-nowrap ${
                                    isCompleted
                                        ? 'bg-green-500 text-white border-green-600'
                                        : 'bg-gray-100 hover:bg-gray-200'
                                }`}
                            >
                                {isCompleted ? 'Ukończono' : 'Ukończ'}
                            </button>
                        </li>
                    )
                })}
            </ul>
        </main>
    )
}