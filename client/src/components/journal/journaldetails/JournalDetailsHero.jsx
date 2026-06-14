function JournalDetailsHero({ title, category, date, image }) {
    return (
        <div className="relative mb-8 rounded-xl overflow-hidden h-[400px] md:h-[500px]">
            <img
                src={image}
                alt={title}
                className="w-full h-full object-cover"
            />
            {/* Dark Overlay for Text Visibility */}
            <div className="absolute inset-0 bg-black/60" />
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <span className="inline-block px-3 py-1 bg-gold text-white text-xs font-semibold tracking-wide uppercase mb-3">
                    {category}
                </span>
                <h1 className="text-3xl md:text-5xl font-playfair font-bold mb-2 drop-shadow-lg text-white">
                    {title}
                </h1>
                <p className="text-white/90 text-sm drop-shadow-md">
                    {date}
                </p>
            </div>
        </div>
    )
}

export default JournalDetailsHero