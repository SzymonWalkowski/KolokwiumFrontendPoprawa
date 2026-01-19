'use client'

import { createContext, useContext, useState } from 'react'

const TaskContext = createContext()

export function TaskProvider({ children }) {
    const [completedCount, setCompletedCount] = useState(0)

    const increment = () => {
        setCompletedCount((prev) => prev + 1)
    }

    const reset = () => {
        setCompletedCount(0)
    }

    return (
        <TaskContext.Provider value={{ completedCount, increment, reset}}>
            {children}
        </TaskContext.Provider>
    )
}

export function useTaskContext() {
    return useContext(TaskContext)
}