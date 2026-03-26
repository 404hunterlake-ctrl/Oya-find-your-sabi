import Head from 'next/head'
import Header from '@/components/Header'

export default function Home() {
  return (
    <>
      <Head>
        <title>Oya - Find Your Sabi</title>
        <meta name="description" content="Find Your Sabi - Nigerian on-demand professional booking platform" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Header />

      <main className="flex min-h-[calc(100vh-64px)] flex-col items-center justify-center px-6 py-12 bg-gray-50">
        <div className="text-center space-y-8">
          <h1 className="text-4xl font-bold text-gray-900">
            Find Your Sabi
          </h1>
          <p className="text-lg text-gray-600 max-w-xl">
            Oya is a mobile-first booking platform that connects Nigerians with verified skilled professionals (called Sabis) across every service category. Think Uber — but for any skilled human service in Nigeria.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/client" className="flex-1 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors">
              I'm a Client
            </a>
            <a href="/sabi" className="flex-1 px-8 py-4 border border-gray-300 hover:border-gray-500 text-gray-700 rounded-lg transition-colors">
              I'm a Sabi
            </a>
          </div>
        </div>
      </main>
    </>
  )
}