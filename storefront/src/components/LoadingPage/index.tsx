import React from "react"
import Spinner from "../common/Spinner"

const LoadingPage = () => {
  return (
    <div className="flex items-center justify-center w-screen h-screen">
      <Spinner />
    </div>
  )
}

export default LoadingPage
