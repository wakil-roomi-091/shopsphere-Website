import { useState, useEffect } from 'react';

const AdminJobModal = ({ isOpen, onClose, onSubmit, job }) => {
    const [formData, setFormData] = useState({
        title: '',
        department: 'Retail',
        location: '',
        type: 'Full-time',
        description: '',
        requirements: [],
        isActive: true
    });
    
    const [requirementsText, setRequirementsText] = useState('');

    useEffect(() => {
        const nextFormData = {
            title: job?.title || '',
            department: job?.department || 'Retail',
            location: job?.location || '',
            type: job?.type || 'Full-time',
            description: job?.description || '',
            requirements: job?.requirements || [],
            isActive: job?.isActive !== undefined ? job.isActive : true
        };

        const timeoutId = setTimeout(() => {
            setFormData(prev => {
                if (
                    prev.title === nextFormData.title &&
                    prev.department === nextFormData.department &&
                    prev.location === nextFormData.location &&
                    prev.type === nextFormData.type &&
                    prev.description === nextFormData.description &&
                    JSON.stringify(prev.requirements) === JSON.stringify(nextFormData.requirements) &&
                    prev.isActive === nextFormData.isActive
                ) {
                    return prev;
                }
                return nextFormData;
            });
            setRequirementsText((nextFormData.requirements || []).join('\n'));
        }, 0);

        return () => clearTimeout(timeoutId);
    }, [job]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleRequirementsChange = (e) => {
        const text = e.target.value;
        setRequirementsText(text);
        const requirementsArray = text.split('\n').filter(r => r.trim());
        setFormData(prev => ({ ...prev, requirements: requirementsArray }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                    <h3 className="text-lg font-medium text-gray-900">
                        {job ? 'Edit Job' : 'Add New Job'}
                    </h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Job Title *</label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Department *</label>
                            <select
                                name="department"
                                value={formData.department}
                                onChange={handleChange}
                                required
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500"
                            >
                                <option value="Retail">Retail</option>
                                <option value="Design">Design</option>
                                <option value="Marketing">Marketing</option>
                                <option value="Technology">Technology</option>
                                <option value="Operations">Operations</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Location *</label>
                            <input
                                type="text"
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                required
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Job Type *</label>
                            <select
                                name="type"
                                value={formData.type}
                                onChange={handleChange}
                                required
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500"
                            >
                                <option value="Full-time">Full-time</option>
                                <option value="Part-time">Part-time</option>
                                <option value="Contract">Contract</option>
                                <option value="Internship">Internship</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                            <select
                                name="isActive"
                                value={formData.isActive ? 'active' : 'inactive'}
                                onChange={(e) => setFormData(prev => ({ ...prev, isActive: e.target.value === 'active' }))}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500"
                            >
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            required
                            rows="4"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500"
                            placeholder="Describe the role and responsibilities..."
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Requirements (one per line)</label>
                        <textarea
                            name="requirements"
                            value={requirementsText}
                            onChange={handleRequirementsChange}
                            rows="4"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-500"
                            placeholder="5+ years experience&#10;Strong leadership skills&#10;Excellent communication"
                        />
                    </div>

                    <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 text-sm font-medium text-white bg-gray-900 rounded-md hover:bg-gray-800"
                        >
                            {job ? 'Update Job' : 'Add Job'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AdminJobModal;