function InstagramSection() {
    const instagramImages = [
        {
            id: 1,
            image: "https://images.pexels.com/photos/20819787/pexels-photo-20819787.jpeg",
            link: "https://www.instagram.com/wakilroomi/"
        },
        {
            id: 2,
            image: "https://images.pexels.com/photos/27174569/pexels-photo-27174569.jpeg",
            link: "https://www.instagram.com/wakilroomi/"
        },
        {
            id: 3,
            image: "https://images.pexels.com/photos/27141844/pexels-photo-27141844.jpeg",
            link: "https://www.instagram.com/wakilroomi/"
        },
        {
            id: 4,
            image: "https://images.pexels.com/photos/36356684/pexels-photo-36356684.jpeg",
            link: "https://www.instagram.com/wakilroomi/"
        },
        {
            id: 5,
            image: "https://images.pexels.com/photos/3136161/pexels-photo-3136161.jpeg",
            link: "https://www.instagram.com/wakilroomi/"
        },
    ]

    const openInstagram = (link) => {
        window.open(link, '_blank')
    }

    return (
        <section className="py-20 bg-warm-white">
            <div className="container-custom">
                <div className="text-center mb-12">
                    <div className="section-tag">FOLLOW US</div>
                    <h2 className="section-title">@SHOPSPHERE</h2>
                    <p className="section-desc">
                        Tag us for a chance to be featured
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-1 md:gap-2">
                    {instagramImages.map((item) => (
                        <div
                            key={item.id}
                            onClick={() => openInstagram(item.link)}
                            className="group relative overflow-hidden aspect-square cursor-pointer"
                        >
                            <img
                                src={item.image}
                                alt="Instagram"
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <span className="text-white text-sm font-bold tracking-wide">FOLLOW</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default InstagramSection