import React from 'react'

interface Props {
    children: React.ReactNode
}


function HomeLayout({children}: Props) {
  return (
    <>{children}</>
  )
}

export default HomeLayout
