import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

export default function DashboardLayout() {
    return (
        <div className="min-h-screen bg-xub-bg">
            <Navbar />
            <div className="flex pt-16">
                <Sidebar />
                <main className="flex-1 p-4 sm:p-6 lg:p-8 min-h-[calc(100vh-4rem)] w-full max-w-full overflow-x-hidden">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
