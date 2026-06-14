function ProfileInfo({ user, onEdit }) {
    return (
        <div className="bg-warm-white border border-border rounded-xl p-6">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-playfair font-bold text-charcoal">Profile Information</h2>
                <button
                    onClick={onEdit}
                    className="text-gold text-sm hover:underline"
                >
                    Edit Profile
                </button>
            </div>

            <div className="space-y-3">
                <div>
                    <p className="text-text-muted text-xs uppercase tracking-wide mb-1">Full Name</p>
                    <p className="text-text font-medium">{user?.name || 'Not set'}</p>
                </div>
                <div>
                    <p className="text-text-muted text-xs uppercase tracking-wide mb-1">Email Address</p>
                    <p className="text-text font-medium">{user?.email || 'Not set'}</p>
                </div>
                <div>
                    <p className="text-text-muted text-xs uppercase tracking-wide mb-1">Address</p>
                    {user?.address?.street ? (
                        <p className="text-text font-medium">
                            {user.address.street}<br />
                            {user.address.city}, {user.address.state} {user.address.zipCode}<br />
                            {user.address.country}
                        </p>
                    ) : (
                        <p className="text-text-light">No address saved</p>
                    )}
                </div>
            </div>
        </div>
    )
}

export default ProfileInfo