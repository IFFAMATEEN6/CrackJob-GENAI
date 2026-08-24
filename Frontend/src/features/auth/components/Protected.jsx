import {useAuth} from '../hooks/useAuth'
import {Navigate} from 'react-router'
import React from 'react'
import LoadingOverlay from '../../interview/components/LoadingOverlay.jsx'


const Protected = ({ children }) => {
    const {loading, user} = useAuth()

    if (loading) {
        return (
            <main>
                <LoadingOverlay />
            </main>
        )
    }

    if (!user) {
        return <Navigate to={'/login'} />
    }

    return children
}

export default Protected 