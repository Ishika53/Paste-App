import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import { removeFromPastes } from '../redux/pasteSlice'
import toast from 'react-hot-toast'

const Paste = () => {

    const pastes = useSelector((state) => state.paste.pastes)

    const [searchTerm, setSearchTerm] = useState("")

    const dispatch = useDispatch()

    const filteredData = pastes.filter((paste) =>
        paste.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    function handleDelete(pasteId) {
        dispatch(removeFromPastes(pasteId));
    }

    function handleCopy(content) {
        navigator.clipboard.writeText(content)
        toast.success("Copied to clipboard")
    }

    async function handleShare(paste) {

        const shareData = {
            title: paste.title,
            text: paste.content,
            url: `${window.location.origin}/pastes/${paste._id}`
        }

        try {

            if (navigator.share) {
                await navigator.share(shareData)
                toast.success("Shared successfully")
            }
            else {
                await navigator.clipboard.writeText(shareData.url)
                toast.success("Paste link copied to clipboard")
            }

        } catch (error) {
            console.log("Share cancelled")
        }
    }

    return (
        <div className='min-h-screen bg-gray-100 px-6 py-8'>

            {/* Search bar */}
            <div className='max-w-5xl mx-auto mb-8'>
                <input
                    className='w-full p-4 rounded-xl border border-gray-300
                    bg-white shadow-sm outline-none
                    focus:ring-2 focus:ring-blue-400'
                    type="search"
                    placeholder="Search your pastes..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            {/* Pastes */}
            <div className='max-w-5xl mx-auto flex flex-col gap-6'>

                {
                    filteredData.length > 0 &&
                    filteredData.map((paste) => {

                        return (

                            <div
                                className='bg-white rounded-2xl border border-gray-200
                                shadow-md p-6'
                                key={paste._id}
                            >

                                {/* Title */}
                                <div className='text-xl font-bold text-gray-800 mb-3'>
                                    {paste.title}
                                </div>

                                {/* Content */}
                                <div className='bg-gray-50 rounded-xl p-4
                                text-gray-700 whitespace-pre-wrap break-words'>
                                    {paste.content}
                                </div>

                                {/* Buttons */}
                                <div className='flex flex-wrap gap-3 mt-5'>

                                    {/* EDIT */}
                                    <Link to={`/?pasteId=${paste?._id}`}>
                                        <button className='px-4 py-2 rounded-lg
                                        bg-blue-500 text-white font-medium
                                        hover:bg-blue-600'>
                                            Edit
                                        </button>
                                    </Link>

                                    {/* VIEW */}
                                    <Link to={`/pastes/${paste?._id}`}>
                                        <button className='px-4 py-2 rounded-lg
                                        bg-gray-700 text-white font-medium
                                        hover:bg-gray-800'>
                                            View
                                        </button>
                                    </Link>

                                    {/* DELETE */}
                                    <button
                                        onClick={() => handleDelete(paste?._id)}
                                        className='px-4 py-2 rounded-lg
                                        bg-red-500 text-white font-medium
                                        hover:bg-red-600'
                                    >
                                        Delete
                                    </button>

                                    {/* COPY */}
                                    <button
                                        onClick={() => handleCopy(paste?.content)}
                                        className='px-4 py-2 rounded-lg
                                        bg-green-500 text-white font-medium
                                        hover:bg-green-600'
                                    >
                                        Copy
                                    </button>

                                    {/* SHARE */}
                                    <button
                                        onClick={() => handleShare(paste)}
                                        className='px-4 py-2 rounded-lg
                                        bg-purple-500 text-white font-medium
                                        hover:bg-purple-600'
                                    >
                                        Share
                                    </button>

                                </div>

                                {/* Date */}
                                <div className='text-sm text-gray-500 mt-5'>
                                    Created: {new Date(paste.createdAt).toLocaleString('en-IN', {
                                        day: '2-digit',
                                        month: 'short',
                                        year: 'numeric',
                                        hour: '2-digit',
                                        minute: '2-digit'
                                    })}
                                </div>

                            </div>
                        )
                    })
                }

                {/* No pastes */}
                {
                    filteredData.length === 0 && (
                        <div className='text-center text-gray-500 mt-10'>
                            No pastes found.
                        </div>
                    )
                }

            </div>

        </div>
    )
}

export default Paste