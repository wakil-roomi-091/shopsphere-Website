import 'react';

const UserCard = ({ user, onRoleUpdate, onDelete }) => {
    const getRoleBadge = (role) => {
        switch (role) {
            case 'admin':
                return 'bg-purple-100 text-purple-800';
            case 'user':
                return 'bg-blue-100 text-blue-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    const roleOptions = ['user', 'admin'];

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-3">
            {/* Header with User Info */}
            <div className="flex justify-between items-start">
                <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-gray-900 truncate">{user.name}</h3>
                    <p className="text-xs text-gray-500 mt-0.5">{user.email}</p>
                </div>
                <select
                    value={user.role}
                    onChange={(e) => onRoleUpdate(user._id, e.target.value)}
                    className={`text-xs px-2 py-1 rounded-md border-0 focus:ring-1 focus:ring-gray-500 cursor-pointer ${getRoleBadge(user.role)}`}
                >
                    {roleOptions.map((role) => (
                        <option key={role} value={role}>
                            {role.charAt(0).toUpperCase() + role.slice(1)}
                        </option>
                    ))}
                </select>
            </div>

            {/* User Details Grid */}
            <div className="grid grid-cols-2 gap-3 mt-3 pt-3 border-t border-gray-100">
                <div>
                    <p className="text-xs text-gray-500">User ID</p>
                    <p className="text-sm text-gray-700">{user._id?.slice(-8)}</p>
                </div>
                <div>
                    <p className="text-xs text-gray-500">Joined Date</p>
                    <p className="text-sm text-gray-700">{new Date(user.createdAt).toLocaleDateString()}</p>
                </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 mt-4 pt-3 border-t border-gray-100">
                <button
                    onClick={() => onDelete(user._id, user.name)}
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

export default UserCard;