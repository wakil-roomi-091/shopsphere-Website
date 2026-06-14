import 'react';

const JobCard = ({ job, onEdit, onDelete, onToggleActive }) => {
    const getTypeColor = (type) => {
        switch (type) {
            case 'Full-time':
                return 'bg-blue-100 text-blue-800';
            case 'Part-time':
                return 'bg-purple-100 text-purple-800';
            case 'Contract':
                return 'bg-orange-100 text-orange-800';
            case 'Internship':
                return 'bg-green-100 text-green-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-3">
            {/* Header with Job Title and Status */}
            <div className="flex justify-between items-start">
                <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-gray-900 truncate">{job.title}</h3>
                    <p className="text-xs text-gray-500 mt-0.5">{job.department}</p>
                </div>
                <button
                    onClick={() => onToggleActive(job)}
                    className={`px-2 py-1 text-xs font-medium rounded-md ${job.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}
                >
                    {job.isActive ? 'Active' : 'Inactive'}
                </button>
            </div>

            {/* Job Details Grid */}
            <div className="grid grid-cols-2 gap-3 mt-3 pt-3 border-t border-gray-100">
                <div>
                    <p className="text-xs text-gray-500">Location</p>
                    <p className="text-sm text-gray-700">{job.location}</p>
                </div>
                <div>
                    <p className="text-xs text-gray-500">Type</p>
                    <p className={`inline-flex px-2 py-0.5 text-xs font-medium rounded-full ${getTypeColor(job.type)}`}>
                        {job.type}
                    </p>
                </div>
                <div>
                    <p className="text-xs text-gray-500">Salary</p>
                    <p className="text-sm text-gray-700">{job.salary || 'Not specified'}</p>
                </div>
                <div>
                    <p className="text-xs text-gray-500">Posted Date</p>
                    <p className="text-sm text-gray-700">{new Date(job.createdAt).toLocaleDateString()}</p>
                </div>
            </div>

            {/* Description Preview */}
            {job.description && (
                <div className="mt-3 pt-3 border-t border-gray-100">
                    <p className="text-xs text-gray-500 mb-1">Description</p>
                    <p className="text-xs text-gray-600 line-clamp-2">{job.description}</p>
                </div>
            )}

            {/* Requirements Preview */}
            {job.requirements && job.requirements.length > 0 && (
                <div className="mt-2">
                    <p className="text-xs text-gray-500 mb-1">Requirements</p>
                    <div className="flex flex-wrap gap-1">
                        {job.requirements.slice(0, 3).map((req, idx) => (
                            <span key={idx} className="text-xs text-gray-600 bg-gray-100 px-1.5 py-0.5 rounded">
                                {req}
                            </span>
                        ))}
                        {job.requirements.length > 3 && (
                            <span className="text-xs text-gray-500">+{job.requirements.length - 3} more</span>
                        )}
                    </div>
                </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-2 mt-4 pt-3 border-t border-gray-100">
                <button
                    onClick={() => onEdit(job)}
                    className="flex-1 px-3 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-md hover:bg-gray-200 transition-colors flex items-center justify-center gap-1"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Edit
                </button>
                <button
                    onClick={() => onDelete(job._id, job.title)}
                    className="flex-1 px-3 py-2 bg-red-50 text-red-600 text-sm font-medium rounded-md hover:bg-red-100 transition-colors flex items-center justify-center gap-1"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    Delete
                </button>
            </div>
        </div>
    );
};

export default JobCard;