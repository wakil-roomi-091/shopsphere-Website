import { useState } from 'react'
import Navbar from '../components/common/Navbar'

function SizeGuide() {
    const [activeTab, setActiveTab] = useState('women')

    const sizeCharts = {
        women: {
            title: "Women's Size Chart",
            measurements: [
                { size: "XS (0-2)", bust: "31-32", waist: "23-24", hips: "33-34" },
                { size: "S (4-6)", bust: "33-34", waist: "25-26", hips: "35-36" },
                { size: "M (8-10)", bust: "35-36", waist: "27-28", hips: "37-38" },
                { size: "L (12-14)", bust: "37-39", waist: "29-31", hips: "39-41" },
                { size: "XL (16-18)", bust: "40-42", waist: "32-34", hips: "42-44" }
            ]
        },
        men: {
            title: "Men's Size Chart",
            measurements: [
                { size: "XS", chest: "34-36", waist: "28-30", hips: "34-36" },
                { size: "S", chest: "37-39", waist: "31-33", hips: "37-39" },
                { size: "M", chest: "40-42", waist: "34-36", hips: "40-42" },
                { size: "L", chest: "43-45", waist: "37-39", hips: "43-45" },
                { size: "XL", chest: "46-48", waist: "40-42", hips: "46-48" },
                { size: "XXL", chest: "49-52", waist: "43-46", hips: "49-52" }
            ]
        }
    }

    const currentChart = sizeCharts[activeTab]

    return (
        <>
            <Navbar />

            {/* Hero Section */}
            <div className="relative h-[35vh] min-h-[250px] bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1920&h=400&fit=crop&q=80")' }}>
                <div className="absolute inset-0 bg-black/40"></div>
                <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
                    <h1 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-3">Size Guide</h1>
                    <p className="text-white/90 text-base max-w-2xl">
                        Find your perfect fit with our measurement guide
                    </p>
                </div>
            </div>

            <div className="min-h-screen bg-cream py-16 pb-24">
                <div className="container-custom max-w-5xl mx-auto px-4">

                    {/* How to Measure */}
                    <div className="bg-white p-6 rounded-lg border border-border mb-10">
                        <h2 className="font-playfair text-xl md:text-2xl font-bold text-charcoal text-center mb-6">How to Measure</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="text-center">
                                <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-3">
                                    <svg className="w-8 h-8 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                </div>
                                <h3 className="font-bold text-charcoal mb-2">Bust / Chest</h3>
                                <p className="text-text-light text-xs">Measure around the fullest part of your chest, keeping the tape level</p>
                            </div>
                            <div className="text-center">
                                <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-3">
                                    <svg className="w-8 h-8 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 12h2m7-2v2m0 0v2m0-2h2m-7 0H3m18 0h-2m-7 0v2m0 0v2m0-2h2m-7 0H3" />
                                    </svg>
                                </div>
                                <h3 className="font-bold text-charcoal mb-2">Waist</h3>
                                <p className="text-text-light text-xs">Measure around the narrowest part of your natural waist</p>
                            </div>
                            <div className="text-center">
                                <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-3">
                                    <svg className="w-8 h-8 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                                    </svg>
                                </div>
                                <h3 className="font-bold text-charcoal mb-2">Hips</h3>
                                <p className="text-text-light text-xs">Measure around the fullest part of your hips, keeping the tape level</p>
                            </div>
                        </div>
                    </div>

                    {/* Size Tab Buttons */}
                    <div className="flex justify-center gap-4 mb-8">
                        <button
                            onClick={() => setActiveTab('women')}
                            className={`px-6 py-2 text-sm font-bold tracking-wide uppercase transition-colors ${activeTab === 'women'
                                    ? 'bg-charcoal text-warm-white'
                                    : 'bg-white text-charcoal border border-border hover:bg-gold/10'
                                }`}
                        >
                            Women's
                        </button>
                        <button
                            onClick={() => setActiveTab('men')}
                            className={`px-6 py-2 text-sm font-bold tracking-wide uppercase transition-colors ${activeTab === 'men'
                                    ? 'bg-charcoal text-warm-white'
                                    : 'bg-white text-charcoal border border-border hover:bg-gold/10'
                                }`}
                        >
                            Men's
                        </button>
                    </div>

                    {/* Size Chart Table */}
                    <div className="bg-white rounded-lg border border-border overflow-hidden mb-10">
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gold/10">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-sm font-semibold text-charcoal">Size</th>
                                        {activeTab === 'women' ? (
                                            <>
                                                <th className="px-6 py-3 text-left text-sm font-semibold text-charcoal">Bust (in)</th>
                                                <th className="px-6 py-3 text-left text-sm font-semibold text-charcoal">Waist (in)</th>
                                                <th className="px-6 py-3 text-left text-sm font-semibold text-charcoal">Hips (in)</th>
                                            </>
                                        ) : (
                                            <>
                                                <th className="px-6 py-3 text-left text-sm font-semibold text-charcoal">Chest (in)</th>
                                                <th className="px-6 py-3 text-left text-sm font-semibold text-charcoal">Waist (in)</th>
                                                <th className="px-6 py-3 text-left text-sm font-semibold text-charcoal">Hips (in)</th>
                                            </>
                                        )}
                                    </tr>
                                </thead>
                                <tbody>
                                    {currentChart.measurements.map((item, index) => (
                                        <tr key={index} className="border-t border-border">
                                            <td className="px-6 py-3 text-sm font-medium text-charcoal">{item.size}</td>
                                            <td className="px-6 py-3 text-sm text-text-light">{activeTab === 'women' ? item.bust : item.chest}</td>
                                            <td className="px-6 py-3 text-sm text-text-light">{item.waist}</td>
                                            <td className="px-6 py-3 text-sm text-text-light">{item.hips}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* International Conversion */}
                    <div className="mb-12">
                        <h2 className="font-playfair text-xl md:text-2xl font-bold text-charcoal text-center mb-6">International Size Conversion</h2>
                        <div className="bg-white rounded-lg border border-border overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="bg-gold/10">
                                        <tr>
                                            <th className="px-4 py-3 text-left text-sm font-semibold text-charcoal">US</th>
                                            <th className="px-4 py-3 text-left text-sm font-semibold text-charcoal">UK</th>
                                            <th className="px-4 py-3 text-left text-sm font-semibold text-charcoal">EU</th>
                                            <th className="px-4 py-3 text-left text-sm font-semibold text-charcoal">AU</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr className="border-t border-border"><td className="px-4 py-3 text-sm">XS (0-2)</td><td className="px-4 py-3 text-sm">6</td><td className="px-4 py-3 text-sm">34</td><td className="px-4 py-3 text-sm">6</td></tr>
                                        <tr className="border-t border-border"><td className="px-4 py-3 text-sm">S (4-6)</td><td className="px-4 py-3 text-sm">8-10</td><td className="px-4 py-3 text-sm">36-38</td><td className="px-4 py-3 text-sm">8-10</td></tr>
                                        <tr className="border-t border-border"><td className="px-4 py-3 text-sm">M (8-10)</td><td className="px-4 py-3 text-sm">12-14</td><td className="px-4 py-3 text-sm">40-42</td><td className="px-4 py-3 text-sm">12-14</td></tr>
                                        <tr className="border-t border-border"><td className="px-4 py-3 text-sm">L (12-14)</td><td className="px-4 py-3 text-sm">16-18</td><td className="px-4 py-3 text-sm">44-46</td><td className="px-4 py-3 text-sm">16-18</td></tr>
                                        <tr className="border-t border-border"><td className="px-4 py-3 text-sm">XL (16-18)</td><td className="px-4 py-3 text-sm">20-22</td><td className="px-4 py-3 text-sm">48-50</td><td className="px-4 py-3 text-sm">20-22</td></tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    {/* Tips */}
                    <div className="bg-gold/10 p-6 rounded-lg">
                        <h3 className="font-playfair text-lg font-bold text-charcoal mb-3 text-center">Size Tips</h3>
                        <div className="space-y-2 text-text-light text-sm">
                            <p>📏 If you're between sizes, we recommend sizing up for a more comfortable fit</p>
                            <p>🧥 For outerwear, consider ordering one size up to layer comfortably</p>
                            <p>👗 For fitted dresses, use your bust and hip measurements as the primary guide</p>
                            <p>💬 Have questions? Our <a href="/contact" className="text-gold hover:underline">customer service team</a> is happy to help with fit recommendations</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default SizeGuide