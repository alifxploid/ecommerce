"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Lock } from "lucide-react"

interface PrivacyPopupProps {
  children: React.ReactNode
}

export function PrivacyPopup({ children }: PrivacyPopupProps) {
  const [open, setOpen] = useState(false)
  const siteName = process.env.NEXT_PUBLIC_APP_NAME || "Our Platform"

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="w-[95vw] sm:max-w-xl max-h-[75vh] rounded-2xl border-0 shadow-2xl overflow-hidden p-4 sm:p-6">
        <DialogHeader className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-700 text-white p-4 sm:p-6 -m-4 sm:-m-6 mb-4 sm:mb-6">
          <div className="flex items-center gap-3">
            <Lock className="h-5 w-5 sm:h-6 sm:w-6" />
            <DialogTitle className="text-xl sm:text-2xl font-bold">Privacy Policy</DialogTitle>
          </div>
          <DialogDescription className="text-emerald-100 mt-2 text-sm sm:text-base">
            Learn how we collect, use, and protect your information.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="h-[50vh] sm:h-[50vh] px-4 sm:px-6 [&>div>div]:!pr-0">
          <style jsx>{`
            .scrollbar-hide::-webkit-scrollbar {
              width: 6px;
            }
            .scrollbar-hide::-webkit-scrollbar-track {
              background: #f1f5f9;
              border-radius: 3px;
            }
            .scrollbar-hide::-webkit-scrollbar-thumb {
              background: #cbd5e1;
              border-radius: 3px;
            }
            .scrollbar-hide::-webkit-scrollbar-thumb:hover {
              background: #94a3b8;
            }
          `}</style>
          <div className="space-y-4 sm:space-y-6 text-sm sm:text-base leading-relaxed scrollbar-hide">
            <section>
              <h3 className="text-base sm:text-lg font-bold text-slate-800 mb-3 border-l-4 border-emerald-500 pl-4">1. Information We Collect</h3>
              <p className="text-sm sm:text-base text-slate-600 leading-7">
                {siteName} collects information you provide directly to us, such as when you create an account, make a purchase, or contact us for support.
              </p>
            </section>

            <section>
              <h3 className="text-base sm:text-lg font-bold text-slate-800 mb-3 border-l-4 border-teal-500 pl-4">2. How We Use Your Information</h3>
              <p className="text-sm sm:text-base text-slate-600 leading-7">
                We use the information we collect to provide, maintain, and improve our services, process transactions, and communicate with you about {siteName}.
              </p>
            </section>

            <section>
              <h3 className="text-base sm:text-lg font-bold text-slate-800 mb-3 border-l-4 border-cyan-500 pl-4">3. Information Sharing</h3>
              <p className="text-sm sm:text-base text-slate-600 leading-7">
                {siteName} does not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy.
              </p>
            </section>

            <section>
              <h3 className="text-base sm:text-lg font-bold text-slate-800 mb-3 border-l-4 border-blue-500 pl-4">4. Data Security</h3>
              <p className="text-sm sm:text-base text-slate-600 leading-7">
                We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
              </p>
            </section>

            <section>
              <h3 className="text-base sm:text-lg font-bold text-slate-800 mb-3 border-l-4 border-indigo-500 pl-4">5. Cookies and Tracking</h3>
              <p className="text-sm sm:text-base text-slate-600 leading-7">
                {siteName} uses cookies and similar tracking technologies to enhance your experience and analyze how our services are used.
              </p>
            </section>

            <section>
              <h3 className="text-base sm:text-lg font-bold text-slate-800 mb-3 border-l-4 border-purple-500 pl-4">6. Your Rights</h3>
              <p className="text-sm sm:text-base text-slate-600 leading-7">
                You have the right to access, update, or delete your personal information. You may also opt out of certain communications from {siteName}.
              </p>
            </section>

            <section>
              <h3 className="text-base sm:text-lg font-bold text-slate-800 mb-3 border-l-4 border-pink-500 pl-4">7. Children&apos;s Privacy</h3>
              <p className="text-sm sm:text-base text-slate-600 leading-7">
                {siteName} does not knowingly collect personal information from children under 13. If we become aware of such collection, we will take steps to delete the information.
              </p>
            </section>

            <section>
              <h3 className="text-base sm:text-lg font-bold text-slate-800 mb-3 border-l-4 border-red-500 pl-4">8. Changes to Privacy Policy</h3>
              <p className="text-sm sm:text-base text-slate-600 leading-7">
                {siteName} may update this privacy policy from time to time. We will notify you of any changes by posting the new policy on this page.
              </p>
            </section>

            <section>
              <h3 className="text-base sm:text-lg font-bold text-slate-800 mb-3 border-l-4 border-orange-500 pl-4">9. Contact Us</h3>
              <p className="text-sm sm:text-base text-slate-600 leading-7">
                If you have any questions about this Privacy Policy, please contact us through our official support channels.
              </p>
            </section>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}