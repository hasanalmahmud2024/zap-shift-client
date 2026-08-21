import React from 'react';
import useAuth from '../hooks/useAuth';
import LoadingPage from '../components/Loadingpage/LoadingPage';
import useRole from '../hooks/useRole';
import Forbidden from '../components/Forbidden/Forbidden';

const AdminRoute = ({ children }) => {
    const { loading } = useAuth();
    const { role, roleLoading } = useRole();

    if (loading || roleLoading) {
        return <LoadingPage></LoadingPage>
    }

    if (role !== 'admin') {
        return <Forbidden></Forbidden>
    }

    return (children);
};

export default AdminRoute;