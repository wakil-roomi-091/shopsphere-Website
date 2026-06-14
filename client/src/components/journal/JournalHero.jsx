function JournalHero() {
    return (
        <div className="relative mb-12 rounded-xl overflow-hidden h-[300px] md:h-[400px]">
            <img
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&h=500&fit=crop"
                alt="Journal"
                className="w-full h-full object-cover"
            />
            {/* Darker Overlay for Text Visibility */}
            <div className="absolute inset-0 bg-black/70" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
                <h1 className="text-4xl md:text-6xl font-playfair font-bold mb-3 drop-shadow-lg text-white">
                    The Journal
                </h1>
                <p className="text-base md:text-lg max-w-2xl text-white drop-shadow-md font-medium">
                    Stories, style guides, and behind the scenes from ShopSphere.
                </p>
            </div>
        </div>
    )
}

export default JournalHero