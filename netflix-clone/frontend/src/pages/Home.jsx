import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="min-h-screen bg-[#141414]">
      {/* Hero Section */}
      <div className="relative h-screen flex items-center"
        style={{
          backgroundImage: 'url(https://picsum.photos/seed/netflix-hero/1600/900)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}>
        <div className="hero-gradient absolute inset-0" />
        <div className="relative z-10 px-6 md:px-16 max-w-2xl slide-right">
          <h1 className="font-['Bebas_Neue'] text-5xl md:text-7xl text-white mb-4 leading-tight">
            Unlimited Movies, TV Shows, and More
          </h1>
          <p className="text-gray-200 text-lg md:text-xl mb-8 font-['DM_Sans']">
            Watch anywhere. Cancel anytime.
          </p>
          <div className="flex gap-4">
            <Link to="/browse"
              className="bg-white text-black font-bold px-8 py-3 rounded flex items-center gap-2 hover:bg-gray-200 transition-colors text-lg">
              ▶ Play
            </Link>
            <Link to="/browse"
              className="bg-gray-500/70 text-white font-bold px-8 py-3 rounded flex items-center gap-2 hover:bg-gray-500/90 transition-colors text-lg backdrop-blur-sm">
              ℹ More Info
            </Link>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="py-20 px-6 md:px-16">
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            { icon: '📺', title: 'Watch Everywhere', desc: 'Stream on your phone, tablet, laptop, and TV.' },
            { icon: '⬇️', title: 'Download Shows', desc: 'Save your favorites easily and always have something to watch.' },
            { icon: '👶', title: 'Kids Profiles', desc: 'Send kids on adventures with their favorite characters.' },
          ].map((f, i) => (
            <div key={i} className="text-center p-6 rounded-xl border border-gray-800 hover:border-[#E50914] transition-colors">
              <div className="text-5xl mb-4">{f.icon}</div>
              <h3 className="text-white text-xl font-bold mb-2">{f.title}</h3>
              <p className="text-gray-400">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="text-center py-20 border-t border-gray-800">
        <h2 className="text-white text-3xl font-bold mb-4">Ready to watch? Join today.</h2>
        <Link to="/login"
          className="bg-[#E50914] text-white font-bold px-10 py-4 rounded-lg text-lg hover:bg-[#f40612] transition-colors inline-block">
          Get Started
        </Link>
      </div>
    </div>
  )
}
