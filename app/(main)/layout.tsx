import React from 'react'

interface Props {
    children: React.ReactNode
}


function HomeLayout({children}: Props) {
  return (
    <div>
      <main className="">
        {children}
      </main>
    </div>
  )
}

export default HomeLayout
