import React from 'react'
import { useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'

const ViewPaste = () => {

  const { id } = useParams()

  const allPastes = useSelector((state) => state.paste.pastes)

  const paste = allPastes.find((p) => p._id === id)

  if (!paste) {
    return (
      <div className="min-h-screen bg-gray-100 p-8">
        <h1 className="text-2xl font-bold">
          Paste not found
        </h1>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      {/* Title */}
      <div className="flex items-center justify-between max-w-5xl mx-auto">

        <input
          className="w-2/3 p-3 rounded-xl border border-gray-300
                     outline-none bg-white cursor-default select-none"
          type="text"
          value={paste.title}
          disabled
        />

      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto mt-6">

        <textarea
          className="w-full h-96 p-4 rounded-xl border border-gray-300
                     outline-none resize-none bg-white cursor-default select-none"
          value={paste.content}
          disabled
        />

      </div>

    </div>
  )
}

export default ViewPaste