import AppShell from '@/components/AppShell'
import { AppFontWrapper } from '@/components/AppFontWrapper'
import { BudgetsProvider } from '@/context/BudgetsContext'
import { TransactionsProvider } from '@/context/TransactionsContext'
import { ThemeProvider } from '@/context/ThemeContext'
import { OnboardingProvider } from '@/context/OnboardingContext'
import { OnboardingTour } from '@/components/onboarding/OnboardingTour'
import { Geist } from 'next/font/google'

// A — Geist Sans
const fontA = Geist({
  subsets: ['latin'],
  variable: '--font-a',
})

const fontVariables = fontA.variable

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <TransactionsProvider>
        <BudgetsProvider>
          <OnboardingProvider>
            <AppFontWrapper fontVariables={fontVariables}>
              <AppShell>{children}</AppShell>
              <OnboardingTour />
            </AppFontWrapper>
          </OnboardingProvider>
        </BudgetsProvider>
      </TransactionsProvider>
    </ThemeProvider>
  )
}