const UserTableRow = ({ user, onRoleUpdate, onDelete, isCurrentUser }) => {
    const getRoleColor = (role) => {
        return role?.toLowerCase() === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-gray-100 text-gray-800';
    };

    return (
        <tr className="hover:bg-gray-50">
            <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                    <img
                        src={user.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&q=80'}
                        alt={user.name}
                        className="w-8 h-8 rounded-full object-cover"
                    />
                    <div className="ml-3">
                        <div className="text-sm font-medium text-gray-900">
                            {user.name}
                            {isCurrentUser && <span className="ml-2 text-xs text-gray-400">(You)</span>}
                        </div>
                        <div className="text-xs text-gray-500">ID: {user._id?.slice(-8)}</div>
                    </div>
                </div>
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                {user.email}
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
                {isCurrentUser ? (
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getRoleColor(user.role)}`}>
                        {user.role} (Cannot change own role)
                    </span>
                ) : (
                    <select
                        value={user.role?.toLowerCase() || 'user'}
                        onChange={(e) => onRoleUpdate(user._id, e.target.value)}
                        className={`px-2 py-1 text-xs font-medium rounded-full border-0 focus:ring-1 focus:ring-gray-500 cursor-pointer ${getRoleColor(user.role)}`}
                    >
                        <option value="user" className="text-gray-900">User</option>
                        <option value="admin" className="text-gray-900">Admin</option>
                    </select>
                )}
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {new Date(user.createdAt).toLocaleDateString()}
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <button
                    onClick={() => onDelete(user._id, user.name)}
                    className="text-red-600 hover:text-red-900 transition-colors"
                    disabled={isCurrentUser}
                    title={isCurrentUser ? "Cannot delete yourself" : "Delete user"}
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                </button>
            </td>
        </tr>
    );
};

export default UserTableRow;