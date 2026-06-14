import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminSidebar from '../components/admin/AdminSidebar';
import AdminJobModal from '../components/admin/AdminJobModal';
import JobTableRow from '../components/admin/JobTableRow';
import JobCard from '../components/admin/JobCard';
import ConfirmModal from '../components/common/ConfirmModal';
import ActionModal from '../components/common/ActionModal';

const AdminJobs = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingJob, setEditingJob] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [typeFilter, setTypeFilter] = useState('');
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [showActionModal, setShowActionModal] = useState(false);
    const [deleteId, setDeleteId] = useState(null);
    const [deleteName, setDeleteName] = useState('');
    const [actionType, setActionType] = useState('');
    const [actionItemName, setActionItemName] = useState('');
    const navigate = useNavigate();

    const fetchJobs = useCallback(async () => {
        const token = localStorage.getItem('userToken');

        if (!token) {
            navigate('/login');
            return;
        }

        try {
            const response = await fetch('http://localhost:5000/api/jobs', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.status === 401 || response.status === 403) {
                navigate('/login');
                return;
            }

            if (!response.ok) {
                throw new Error('Failed to fetch jobs');
            }

            const data = await response.json();
            setJobs(data);
        } catch (error) {
            console.error('Error fetching jobs:', error);
        } finally {
            setLoading(false);
        }
    }, [navigate]);

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchJobs();
        }, 0);
        return () => clearTimeout(timer);
    }, [fetchJobs]);

    const handleSubmit = async (formData) => {
        const token = localStorage.getItem('userToken');
        const isEditing = !!editingJob;

        const itemName = formData.title || (editingJob?.title || 'Job');

        const url = isEditing
            ? `http://localhost:5000/api/jobs/admin/${editingJob._id}`
            : 'http://localhost:5000/api/jobs/admin';

        const method = isEditing ? 'PUT' : 'POST';

        try {
            const response = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                await fetchJobs();
                setShowModal(false);
                setEditingJob(null);

                setActionType(isEditing ? 'edit' : 'add');
                setActionItemName(itemName);
                setShowActionModal(true);
            }
        } catch (error) {
            console.error('Error saving job:', error);
        }
    };

    const confirmDelete = (jobId, jobTitle) => {
        setDeleteId(jobId);
        setDeleteName(jobTitle);
        setShowConfirmModal(true);
    };

    const handleDelete = async () => {
        if (!deleteId) return;

        const token = localStorage.getItem('userToken');

        try {
            const response = await fetch(`http://localhost:5000/api/jobs/admin/${deleteId}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                await fetchJobs();
                setShowConfirmModal(false);

                setActionType('delete');
                setActionItemName(deleteName);
                setShowActionModal(true);

                setDeleteId(null);
                setDeleteName('');
            }
        } catch (error) {
            console.error('Error deleting job:', error);
        }
    };

    const handleEdit = (job) => {
        setEditingJob(job);
        setShowModal(true);
    };

    const handleToggleActive = async (job) => {
        const token = localStorage.getItem('userToken');

        try {
            const response = await fetch(`http://localhost:5000/api/jobs/admin/${job._id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ ...job, isActive: !job.isActive })
            });

            if (response.ok) {
                await fetchJobs();
            }
        } catch (error) {
            console.error('Error toggling job status:', error);
        }
    };

    const filteredJobs = jobs.filter(job => {
        const matchesSearch = job.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            job.department?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            job.location?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesType = typeFilter ? job.type === typeFilter : true;
        return matchesSearch && matchesType;
    });

    const stats = {
        total: jobs.length,
        active: jobs.filter(j => j.isActive).length,
        inactive: jobs.filter(j => !j.isActive).length,
        fullTime: jobs.filter(j => j.type === 'Full-time').length,
        partTime: jobs.filter(j => j.type === 'Part-time').length,
        contract: jobs.filter(j => j.type === 'Contract').length
    };

    if (loading) {
        return (
            <div className="flex min-h-screen bg-gray-100">
                <AdminSidebar />
                <div className="flex-1 flex items-center justify-center pt-20">
                    <div className="text-gray-500">Loading jobs...</div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex min-h-screen bg-gray-100">
            <AdminSidebar />
            <main className="flex-1 overflow-y-auto pt-20">
                <div className="p-4 md:p-8">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 md:mb-8">
                        <div>
                            <h1 className="text-xl md:text-2xl font-semibold text-gray-900">Jobs</h1>
                            <p className="text-sm text-gray-500 mt-1">Manage your job listings</p>
                        </div>
                        <button
                            onClick={() => {
                                setEditingJob(null);
                                setShowModal(true);
                            }}
                            className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-md hover:bg-gray-800"
                        >
                            Add New Job
                        </button>
                    </div>

                    {/* Stats Cards - Responsive */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 md:gap-4 mb-6">
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 md:p-4">
                            <p className="text-xs text-gray-500 uppercase">Total Jobs</p>
                            <p className="text-xl md:text-2xl font-semibold text-gray-900">{stats.total}</p>
                        </div>
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 md:p-4">
                            <p className="text-xs text-gray-500 uppercase">Active</p>
                            <p className="text-xl md:text-2xl font-semibold text-green-600">{stats.active}</p>
                        </div>
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 md:p-4">
                            <p className="text-xs text-gray-500 uppercase">Inactive</p>
                            <p className="text-xl md:text-2xl font-semibold text-red-600">{stats.inactive}</p>
                        </div>
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 md:p-4">
                            <p className="text-xs text-gray-500 uppercase">Full-time</p>
                            <p className="text-xl md:text-2xl font-semibold text-blue-600">{stats.fullTime}</p>
                        </div>
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 md:p-4">
                            <p className="text-xs text-gray-500 uppercase">Part-time</p>
                            <p className="text-xl md:text-2xl font-semibold text-purple-600">{stats.partTime}</p>
                        </div>
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 md:p-4">
                            <p className="text-xs text-gray-500 uppercase">Contract</p>
                            <p className="text-xl md:text-2xl font-semibold text-orange-600">{stats.contract}</p>
                        </div>
                    </div>

                    {/* Search and Filter */}
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                        <div className="px-4 md:px-6 py-4 border-b border-gray-200 flex flex-col sm:flex-row gap-4">
                            <input
                                type="text"
                                placeholder="Search by title, department or location..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500 text-sm"
                            />
                            <select
                                value={typeFilter}
                                onChange={(e) => setTypeFilter(e.target.value)}
                                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500 text-sm"
                            >
                                <option value="">All Types</option>
                                <option value="Full-time">Full-time</option>
                                <option value="Part-time">Part-time</option>
                                <option value="Contract">Contract</option>
                                <option value="Internship">Internship</option>
                            </select>
                        </div>

                        {/* Desktop: Table View */}
                        <div className="hidden md:block overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Job Title</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Posted Date</th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {filteredJobs.map((job) => (
                                        <JobTableRow
                                            key={job._id}
                                            job={job}
                                            onEdit={handleEdit}
                                            onDelete={confirmDelete}
                                            onToggleActive={handleToggleActive}
                                        />
                                    ))}
                                </tbody>
                            </table>

                            {filteredJobs.length === 0 && (
                                <div className="text-center py-12 text-gray-500">
                                    No jobs found
                                </div>
                            )}
                        </div>

                        {/* Mobile: Card View */}
                        <div className="md:hidden p-4">
                            {filteredJobs.length === 0 ? (
                                <div className="text-center py-12 text-gray-500">
                                    No jobs found
                                </div>
                            ) : (
                                filteredJobs.map((job) => (
                                    <JobCard
                                        key={job._id}
                                        job={job}
                                        onEdit={handleEdit}
                                        onDelete={confirmDelete}
                                        onToggleActive={handleToggleActive}
                                    />
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </main>

            {/* Job Form Modal */}
            <AdminJobModal
                isOpen={showModal}
                onClose={() => {
                    setShowModal(false);
                    setEditingJob(null);
                }}
                onSubmit={handleSubmit}
                job={editingJob}
            />

            {/* Delete Confirmation Modal */}
            <ConfirmModal
                isOpen={showConfirmModal}
                onClose={() => {
                    setShowConfirmModal(false);
                    setDeleteId(null);
                    setDeleteName('');
                }}
                onConfirm={handleDelete}
                title="Delete Job"
                itemName={deleteName}
                confirmText="Delete"
            />

            {/* Success Action Modal */}
            <ActionModal
                isOpen={showActionModal}
                onClose={() => setShowActionModal(false)}
                type={actionType}
                itemName={actionItemName}
                action={actionType}
            />
        </div>
    );
};

export default AdminJobs;