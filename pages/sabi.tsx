import Head from 'next/head'

export default function SabiPage() {
  return (
    <>
      <Head>
        <title>Oya - Sabis</title>
        <meta name="description" content="Oya - Find Your Sabi - Sabis" />
      </Head>

      <main className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center px-6 py-12 bg-gray-50">
        <div className="text-center space-y-6">
          <h1 className="text-3xl font-bold text-gray-900">
            For Sabis
          </h1>
          <p className="text-lg text-gray-600 max-w-xl">
            Join our platform to offer your skills and services to clients across Nigeria.
          </p>
          <a href="/" className="px-6 py-3 border border-gray-300 hover:border-gray-500 text-gray-700 font-medium rounded-lg transition-colors">
            Back to Home
          </a>
        </div>
      </main>
    </>
  )
}