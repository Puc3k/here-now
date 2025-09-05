import { MapPin, Shield, Clock, Users } from 'lucide-react'
import ShareButton from '@/components/ui/ShareButton'

export default function Home () {
  return (
    <div
      className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center">
        <div className="relative mb-8">
          <div className="inline-block animate-pulse">
            <MapPin
              className="w-20 h-20 text-blue-600 mx-auto drop-shadow-lg"
              strokeWidth={ 1.5 }
            />
          </div>
          <div className="absolute inset-0 animate-ping">
            <MapPin
              className="w-20 h-20 text-primary/30 mx-auto"
              strokeWidth={ 1.5 }
            />
          </div>
        </div>

        <div className="space-y-6">
          <div className="space-y-3">
            <h1
              className="text-4xl font-bold text-gray-900 dark:text-white leading-tight">
              Share Your Location
              <span className="block text-blue-600">Securely</span>
            </h1>
            <p
              className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              Privacy-first location sharing with temporary links that expire
              automatically.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 text-sm">
            <div className="flex items-center justify-center space-x-2 text-gray-600 dark:text-gray-300">
              <Shield className="w-4 h-4 text-blue-600" />
              <span>End-to-end encrypted</span>
            </div>
            <div className="flex items-center justify-center space-x-2 text-gray-600 dark:text-gray-300">
              <Clock className="w-4 h-4 text-blue-600" />
              <span>Auto-expires in 24 hours</span>
            </div>
            <div className="flex items-center justify-center space-x-2 text-gray-600 dark:text-gray-300">
              <Users className="w-4 h-4 text-blue-600" />
              <span>No registration required</span>
            </div>
          </div>

          <div className="pt-4">
            <ShareButton variant="default" size="lg">
              <span>Share My Location</span>
            </ShareButton>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              By sharing your location, you agree to our{' '}
              <a
                href="#"
                className="text-primary hover:text-primary/80 transition-colors duration-200 underline"
              >
                Privacy Policy
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
