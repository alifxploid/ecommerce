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
import { Shield } from "lucide-react"

interface TermsPopupProps {
  children: React.ReactNode
}

export function TermsPopup({ children }: TermsPopupProps) {
  const [open, setOpen] = useState(false)
  const siteName = process.env.NEXT_PUBLIC_APP_NAME || "Our Platform"

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="w-[95vw] sm:max-w-xl max-h-[75vh] rounded-2xl border-0 shadow-2xl overflow-hidden p-4 sm:p-6">
        <DialogHeader className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 text-white p-4 sm:p-6 -m-4 sm:-m-6 mb-4 sm:mb-6">
          <div className="flex items-center gap-3">
            <Shield className="h-5 w-5 sm:h-6 sm:w-6" />
            <DialogTitle className="text-xl sm:text-2xl font-bold">Terms of Service</DialogTitle>
          </div>
          <DialogDescription className="text-blue-100 mt-2 text-sm sm:text-base">
            Please read our terms of service carefully.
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
              <h3 className="text-base sm:text-lg font-bold text-slate-800 mb-3 border-l-4 border-blue-500 pl-4">1. Acceptance of Terms</h3>
              <p className="text-sm sm:text-base text-slate-600 leading-7">
                By accessing and using {siteName}, you accept and agree to be bound by the terms and provision of this agreement.
              </p>
            </section>

            <section>
              <h3 className="text-base sm:text-lg font-bold text-slate-800 mb-3 border-l-4 border-purple-500 pl-4">2. Use License</h3>
              <p className="text-sm sm:text-base text-slate-600 leading-7">
                Permission is granted to temporarily download one copy of the materials on {siteName} for personal, non-commercial transitory viewing only.
              </p>
            </section>

            <section>
              <h3 className="text-base sm:text-lg font-bold text-slate-800 mb-3 border-l-4 border-indigo-500 pl-4">3. Disclaimer</h3>
              <p className="text-sm sm:text-base text-slate-600 leading-7">
                The materials on {siteName} are provided on an &apos;as is&apos; basis. {siteName} makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
              </p>
            </section>

            <section>
              <h3 className="text-base sm:text-lg font-bold text-slate-800 mb-3 border-l-4 border-cyan-500 pl-4">4. Limitations</h3>
              <p className="text-sm sm:text-base text-slate-600 leading-7">
                In no event shall {siteName} or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on {siteName}, even if {siteName} or a {siteName} authorized representative has been notified orally or in writing of the possibility of such damage.
              </p>
            </section>

            <section>
              <h3 className="text-base sm:text-lg font-bold text-slate-800 mb-3 border-l-4 border-teal-500 pl-4">5. Privacy Policy</h3>
              <p className="text-sm sm:text-base text-slate-600 leading-7">
                Your privacy is important to us. Please review our Privacy Policy, which also governs your use of {siteName}, to understand our practices.
              </p>
            </section>

            <section>
              <h3 className="text-base sm:text-lg font-bold text-slate-800 mb-3 border-l-4 border-green-500 pl-4">6. Governing Law</h3>
              <p className="text-sm sm:text-base text-slate-600 leading-7">
                These terms and conditions are governed by and construed in accordance with the laws of the jurisdiction in which {siteName} operates.
              </p>
            </section>

            <section>
              <h3 className="text-base sm:text-lg font-bold text-slate-800 mb-3 border-l-4 border-yellow-500 pl-4">7. Changes to Terms</h3>
              <p className="text-sm sm:text-base text-slate-600 leading-7">
                {siteName} reserves the right to revise these terms of service at any time without notice. By using this site, you are agreeing to be bound by the then current version of these terms of service.
              </p>
            </section>

            <section>
              <h3 className="text-base sm:text-lg font-bold text-slate-800 mb-3 border-l-4 border-orange-500 pl-4">8. Contact Information</h3>
              <p className="text-sm sm:text-base text-slate-600 leading-7">
                If you have any questions about these Terms of Service, please contact us through our official channels.
              </p>
            </section>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}