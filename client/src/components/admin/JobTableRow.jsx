const JobTableRow = ({ job, onEdit, onDelete, onToggleActive }) => {
    const getTypeStyles = (type) => {
        switch (type) {
            case 'Full-time':
                return 'bg-green-100 text-green-800'
            case 'Part-time':
                return 'bg-blue-100 text-blue-800'
            case 'Contract':
                return 'bg-orange-100 text-orange-800'
            case 'Internship':
                return 'bg-purple-100 text-purple-800'
            default:
                return 'bg-gray-100 text-gray-800'
        }
    }

    return (
        <tr className="hover:bg-gray-50 transition-colors">
            <td className="px-6 py-4">
                <div className="text-sm font-medium text-gray-900">{job.title}</div>
            </td>
            <td className="px-6 py-4">
                <div className="text-sm text-gray-600">{job.department}</div>
            </td>
            <td className="px-6 py-4">
                <div className="text-sm text-gray-600">{job.location}</div>
            </td>
            <td className="px-6 py-4">
                <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getTypeStyles(job.type)}`}>
                    {job.type}
                </span>
            </td>
            <td className="px-6 py-4">
                <button
                    onClick={() => onToggleActive(job)}
                    className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${job.isActive ? 'bg-green-600' : 'bg-gray-200'
                        }`}
                >
                    <span
                        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${job.isActive ? 'translate-x-5' : 'translate-x-0'
                            }`}
                    />
                </button>
            </td>
            <td className="px-6 py-4">
                <div className="text-sm text-gray-600">
                    {new Date(job.postedDate).toLocaleDateString()}
                </div>
            </td>
            <td className="px-6 py-4 text-right">
                <div className="flex items-center justify-end space-x-3">
                    <button
                        onClick={() => onEdit(job)}
                        className="text-gray-600 hover:text-gray-900 transition-colors"
                        title="Edit"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                    </button>
                    <button
                        onClick={() => onDelete(job._id, job.title)}
                        className="text-red-600 hover:text-red-800 transition-colors"
                        title="Delete"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                    </button>
                </div>
            </td>
        </tr>
    )
}

export default JobTableRow