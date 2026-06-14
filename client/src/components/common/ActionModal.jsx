const ActionModal = ({ isOpen, onClose, type, itemName, action }) => {
    if (!isOpen) return null;

    const getConfig = () => {
        switch (type) {
            case 'add':
                return {
                    icon: (
                        <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                        </div>
                    ),
                    title: 'Added Successfully!',
                    buttonColor: 'bg-green-600 hover:bg-green-700',
                    defaultMessage: 'has been added successfully.'
                };
            case 'edit':
                return {
                    icon: (
                        <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                        </div>
                    ),
                    title: 'Updated Successfully!',
                    buttonColor: 'bg-blue-600 hover:bg-blue-700',
                    defaultMessage: 'has been updated successfully.'
                };
            case 'delete':
                return {
                    icon: (
                        <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                            <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                        </div>
                    ),
                    title: 'Deleted Successfully!',
                    buttonColor: 'bg-red-600 hover:bg-red-700',
                    defaultMessage: 'has been deleted successfully.'
                };
            default:
                return {
                    icon: null,
                    title: 'Success!',
                    buttonColor: 'bg-gray-600 hover:bg-gray-700',
                    defaultMessage: 'Operation completed successfully.'
                };
        }
    };

    const config = getConfig();
    const displayMessage = action === 'delete' 
        ? `${itemName} ${config.defaultMessage}`
        : action === 'add'
        ? `${itemName} ${config.defaultMessage}`
        : action === 'edit'
        ? `${itemName} ${config.defaultMessage}`
        : config.defaultMessage;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg w-full max-w-md p-6 animate-fade-in">
                <div className="flex items-center justify-center mb-4">
                    {config.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 text-center mb-2">
                    {config.title}
                </h3>
                <p className="text-gray-600 text-center mb-6">
                    {displayMessage}
                </p>
                <button
                    onClick={onClose}
                    className={`w-full px-4 py-2 text-sm font-medium text-white rounded-md transition-colors ${config.buttonColor}`}
                >
                    Continue
                </button>
            </div>
        </div>
    );
};

export default ActionModal;