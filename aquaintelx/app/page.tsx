import Dashboard from '@/components/Dashboard/Dashboard'
import Sidebar from '@/components/Sidebar/Sidebar'
import React from 'react'

export default function page() {
  return (
    <div className='grid gap-4 p-4 grid-cols-[220px_1fr]'>
      <Sidebar />
      <Dashboard />
    </div>
  )
}
