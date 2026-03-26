import Head from 'next/head'

export default function ClientPage() {
  return (
    <>
      <Head>
        <title>Oya - Clients</title>
        <meta name="description" content="Oya - Find Your Sabi - Clients" />
      </Head>

      <main className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center px-6 py-12 bg-gray-50">
        <div className="text-center space-y-6">
          <h1 className="text-3xl font-bold text-gray-900">
            For Clients
          </h1>
          <p className="text-lg text-gray-600 max-w-xl">
            Find and book skilled professionals (Sabis) for any service you need in Nigeria.
          </p>
          <a href="/" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors">
            Back to Home
          </a>
        </div>
      </main>
    </>
  )
}