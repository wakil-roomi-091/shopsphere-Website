import 'react';

const JobApplicationCard = ({ application, onStatusChange, onDelete, onView }) => {
    const getStatusBadge = (status) => {
        const styles = {
            pending: 'bg-yellow-100 text-yellow-800',
            reviewed: 'bg-blue-100 text-blue-800',
            shortlisted: 'bg-green-100 text-green-800',
            rejected: 'bg-red-100 text-red-800',
            hired: 'bg-purple-100 text-purple-800'
        };
        return styles[status] || 'bg-gray-100 text-gray-800';
    };

    const statusOptions = ['pending', 'reviewed', 'shortlisted', 'rejected', 'hired'];

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-3">
            {/* Header with Candidate Name and Status */}
            <div className="flex justify-between items-start">
                <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-gray-900 truncate">{application.name}</h3>
                    <p className="text-xs text-gray-500 mt-0.5">{application.email}</p>
                </div>
                <select
                    value={application.status}
                    onChange={(e) => onStatusChange(application._id, e.target.value)}
                    className={`text-xs px-2 py-1 rounded-md border-0 focus:ring-1 focus:ring-gray-500 cursor-pointer ${getStatusBadge(application.status)}`}
                >
                    {statusOptions.map((status) => (
                        <option key={status} value={status}>
                            {status.charAt(0).toUpperCase() + status.slice(1)}
                        </option>
                    ))}
                </select>
            </div>

            {/* Job Details */}
            <div className="mt-2">
                <p className="text-xs text-gray-500">Applied For</p>
                <p className="text-sm font-medium text-gray-700">{application.jobTitle}</p>
                {application.jobId?.department && (
                    <p className="text-xs text-gray-500 mt-0.5">{application.jobId.department}</p>
                )}
            </div>

            {/* Contact and Date */}
            <div className="grid grid-cols-2 gap-3 mt-3 pt-3 border-t border-gray-100">
                <div>
                    <p className="text-xs text-gray-500">Phone</p>
                    <p className="text-sm text-gray-700">{application.phone || 'Not provided'}</p>
                </div>
                <div>
                    <p className="text-xs text-gray-500">Applied Date</p>
                    <p className="text-sm text-gray-700">{new Date(application.appliedDate).toLocaleDateString()}</p>
                </div>
            </div>

            {/* Cover Letter Preview */}
            {application.coverLetter && (
                <div className="mt-3 pt-3 border-t border-gray-100">
                    <p className="text-xs text-gray-500 mb-1">Cover Letter</p>
                    <p className="text-xs text-gray-600 line-clamp-2">{application.coverLetter}</p>
                </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-2 mt-4 pt-3 border-t border-gray-100">
                <button
                    onClick={() => onView(application)}
                    className="flex-1 px-3 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-md hover:bg-gray-200 transition-colors flex items-center justify-center gap-1"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    View Details
                </button>
                <button
                    onClick={() => onDelete(application._id, application.name)}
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

export default JobApplicationCard;