import React from 'react'

const LoadingSpinner = () => {
    return (
        <div className="flex items-center justify-center min-h-screen bg-white">
            <div className="text-center space-y-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mx-auto" />
                <p className="text-gray-500 text-sm tracking-wide">Loading...</p>
            </div>
        </div>
    )
}

export default LoadingSpinner