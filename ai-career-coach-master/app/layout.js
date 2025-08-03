import { Inter } from 'next/font/google'
import './globals.css'
import { ClerkProvider } from '@clerk/nextjs'
import { Toaster } from 'sonner'
import Header from '@/components/header'
import { ThemeProvider } from '@/components/theme-provider'
import { dark } from '@clerk/themes'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'CareerElevate',
  description: 'Advance your career with AI-powered guidance',
  metadataBase: new URL('https://careerelevate.vercel.app'),
  manifest: '/manifest.json',
  icons: {
    icon: '/logo.png',
    apple: '/logo.png'
  }
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#ff6b35'
}

export default function RootLayout ({ children }) {
  return (
    <ClerkProvider
      appearance={{
        baseTheme: dark
      }}
    >
      <html lang='en' suppressHydrationWarning>
        <head>
          <link rel='icon' href='/logo-white.svg' sizes='any' />
        </head>
        <body className={`${inter.className}`}>
          <div className='animated-background'></div>
          <div className='content-overlay'></div>
          <ThemeProvider
            attribute='class'
            defaultTheme='dark'
            enableSystem
            disableTransitionOnChange
          >
            <Header />
            <main className='min-h-screen'>{children}</main>
            <Toaster richColors />

            <footer className='relative py-16 mt-20'>
              <div className='container mx-auto px-4'>
                <div className='footer-content-wrapper relative z-10'>
                  <div className='text-center space-y-6 max-w-3xl mx-auto'>
                    <h2 className='text-3xl md:text-4xl font-bold text-foreground'>
                      Take Your Career to New Heights
                    </h2>
                    <p className='text-lg text-muted-foreground'>
                      Experience the power of AI-driven career coaching and
                      professional development.
                    </p>
                    <div className='flex justify-center gap-4 mt-8'>
                      <Link href='/dashboard'>
                        <Button size='lg' className='btn-accent px-8'>
                          Start Your Journey
                        </Button>
                      </Link>
                    </div>
                  </div>
                  <div className='mt-16 pt-8 border-t border-border/50'>
                    <div className='flex flex-col md:flex-row justify-between items-center gap-4 text-muted-foreground'>
                      <p className='text-sm'>
                        © 2025 CareerElevate. All rights reserved.
                      </p>
                      <p className='text-sm flex items-center gap-2'>
                        Crafted with <span className='text-red-500'>❤️</span> by
                        Raj Soni
                      </p>
                    </div>
                  </div>
                </div>
                <div className='footer-gradient absolute inset-0 opacity-30 z-0'></div>
              </div>
            </footer>
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  )
}
