function EditProfileForm({ formData, onChange, onAddressChange, onSubmit, onCancel, saving }) {
    return (
        <div className="bg-warm-white border border-border rounded-xl p-6">
            <h2 className="text-xl font-playfair font-bold text-charcoal mb-4">Edit Profile</h2>

            <form onSubmit={onSubmit} className="space-y-4">
                <div>
                    <label className="block text-text text-sm font-semibold mb-2">Full Name</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={onChange}
                        className="w-full px-4 py-2 bg-cream border border-border rounded-md focus:outline-none focus:border-gold"
                    />
                </div>

                <div>
                    <label className="block text-text text-sm font-semibold mb-2">Email</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={onChange}
                        className="w-full px-4 py-2 bg-cream border border-border rounded-md focus:outline-none focus:border-gold"
                    />
                </div>

                <div className="border-t border-border pt-4">
                    <h3 className="font-semibold text-charcoal mb-3">Shipping Address</h3>

                    <div className="space-y-3">
                        <input
                            type="text"
                            name="street"
                            placeholder="Street Address"
                            value={formData.address.street}
                            onChange={onAddressChange}
                            className="w-full px-4 py-2 bg-cream border border-border rounded-md focus:outline-none focus:border-gold"
                        />

                        <div className="grid grid-cols-2 gap-3">
                            <input
                                type="text"
                                name="city"
                                placeholder="City"
                                value={formData.address.city}
                                onChange={onAddressChange}
                                className="px-4 py-2 bg-cream border border-border rounded-md focus:outline-none focus:border-gold"
                            />
                            <input
                                type="text"
                                name="state"
                                placeholder="State"
                                value={formData.address.state}
                                onChange={onAddressChange}
                                className="px-4 py-2 bg-cream border border-border rounded-md focus:outline-none focus:border-gold"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <input
                                type="text"
                                name="zipCode"
                                placeholder="Zip Code"
                                value={formData.address.zipCode}
                                onChange={onAddressChange}
                                className="px-4 py-2 bg-cream border border-border rounded-md focus:outline-none focus:border-gold"
                            />
                            <input
                                type="text"
                                name="country"
                                placeholder="Country"
                                value={formData.address.country}
                                onChange={onAddressChange}
                                className="px-4 py-2 bg-cream border border-border rounded-md focus:outline-none focus:border-gold"
                            />
                        </div>
                    </div>
                </div>

                <div className="flex gap-3 pt-4">
                    <button
                        type="submit"
                        disabled={saving}
                        className="px-6 py-2 bg-charcoal text-warm-white font-semibold rounded-md hover:bg-gold transition-colors disabled:opacity-50"
                    >
                        {saving ? 'Saving...' : 'Save Changes'}
                    </button>
                    <button
                        type="button"
                        onClick={onCancel}
                        className="px-6 py-2 border border-border text-text-light font-semibold rounded-md hover:bg-cream transition-colors"
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    )
}

export default EditProfileForm