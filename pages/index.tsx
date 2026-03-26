import Head from 'next/head';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Head>
        <title>Oya - Find Your Sabi</title>
        <meta name="description" content="Find verified skilled professionals in Nigeria" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <section className="relative bg-gray-50 py-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="text-center">
            <h1 className="mb-4 text-4xl font-bold text-gray-900 lg:text-5xl">
              Find Your Sabi. Right Now.
            </h1>
            <p className="mb-8 text-xl text-gray-600 lg:text-2xl">
              Nigerian on-demand professional booking platform connecting you with verified skilled professionals across every service category.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="/auth/client-signup"
                className="flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                I'm a Client
              </a>
              <a href="/auth/sabi-signup"
                className="flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-gray-900 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                I'm a Sabi
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <h2 className="mb-6 text-3xl font-bold text-gray-900 text-center">
            How it works
          </h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 text-center">
            <div>
              <h3 className="mb-4 text-xl font-semibold text-gray-900">
                Search for services
              </h3>
              <p className="text-gray-600">
                Browse through hundreds of verified professionals offering various services.
              </p>
            </div>
            <div>
              <h3 className="mb-4 text-xl font-semibold text-gray-900">
                Book instantly
              </h3>
              <p className="text-gray-600">
                Select a professional, choose a time, and book your service in seconds.
              </p>
            </div>
            <div>
              <h3 className="mb-4 text-xl font-semibold text-gray-900">
                Get served
              </h3>
              <p className="text-gray-600">
                Enjoy professional service delivered right to your doorstep.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}