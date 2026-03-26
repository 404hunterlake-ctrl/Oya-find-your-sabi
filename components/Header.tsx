import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <Link href="/" className="flex items-center">
              <h2 className="text-xl font-semibold text-gray-900">
                Oya
              </h2>
            </Link>
          </div>
          <div className="hidden md:flex">
            <Link href="/client" className="px-3 py-2 rounded-md text-sm font-medium text-gray-500 hover:text-gray-900 hover:bg-gray-50">
              Clients
            </Link>
            <Link href="/sabi" className="ml-4 px-3 py-2 rounded-md text-sm font-medium text-gray-500 hover:text-gray-900 hover:bg-gray-50">
              Sabis
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}