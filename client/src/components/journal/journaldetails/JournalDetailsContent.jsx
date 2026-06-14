function JournalDetailsContent({ content }) {
    return (
        <div className="bg-warm-white border border-border rounded-xl p-8 md:p-12">
            <div
                className="prose prose-lg max-w-none text-text-light"
                dangerouslySetInnerHTML={{ __html: content }}
            />
        </div>
    )
}

export default JournalDetailsContent