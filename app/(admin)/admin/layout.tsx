import React from 'react'

interface Props {
    children: React.ReactNode
}


function AdminLayout({children}: Props) {
  return (
    <div>
      <main className="">
        {children}
      </main>
    </div>
  )
}

export default AdminLayout
