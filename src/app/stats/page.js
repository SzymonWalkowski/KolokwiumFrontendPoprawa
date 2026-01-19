'use client'

import { useTaskContext } from '@/context/TaskContext'
import Link from 'next/link'

export default function StatsPage() {
    const { completedCount, reset } = useTaskContext()

    return (
        <main className="max-w-md mx-auto p-4 mt-10">
            <h1 className="text-xl font-bold mb-4">Statystyki</h1>

            <p className="mb-4">
                Ukończone zadania: <strong>{completedCount}</strong>
            </p>

            {completedCount > 10 && (
                <p style={{ color: 'green' }} className="font-bold mb-4">
                    Świetna robota!
                </p>
            )}

            <button onClick={reset}>
                Reset
            </button>


            <Link href="/" className="underline">
                Powrót do strony głównej
            </Link>
        </main>
    )
}