function CollectionHero({ title, description, backgroundImage }) {
    return (
        <div className="relative mb-12 rounded-xl overflow-hidden h-[300px] md:h-[400px]">
            {/* Background Image */}
            <img
                src={backgroundImage}
                alt={title}
                className="w-full h-full object-cover"
            />

            {/* Darker Overlay for Better Text Contrast */}
            <div className="absolute inset-0 bg-black/60" />

            {/* Text Content with Shadow */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
                <h1 className="text-4xl md:text-6xl font-playfair font-bold mb-3 drop-shadow-lg text-white">
                    {title}
                </h1>
                <p className="text-base md:text-lg max-w-2xl text-white drop-shadow-md font-medium">
                    {description}
                </p>
            </div>
        </div>
    )
}

export default CollectionHero