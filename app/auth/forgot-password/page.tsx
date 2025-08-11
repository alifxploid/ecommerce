'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import Link from 'next/link'
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'

// Validation Schema
const forgotPasswordSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address')
})

type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>
type Step = 'email' | 'sent' | 'success'

export default function ForgotPasswordPage() {
  const [currentStep, setCurrentStep] = useState<Step>('email')
  const [isLoading, setIsLoading] = useState(false)
  const [userEmail, setUserEmail] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors, isValid }
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    mode: 'onChange'
  })

  const onSubmit = async (data: ForgotPasswordFormData) => {
    setIsLoading(true)
    setUserEmail(data.email)
    
    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 1500))
      toast.success('Password reset email sent successfully!')
      setCurrentStep('sent')
    } catch {
      toast.error('Failed to send reset email. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleResendEmail = async () => {
    setIsLoading(true)
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      toast.success('Reset email sent again!')
    } catch {
      toast.error('Failed to resend email. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleResetSuccess = () => {
    setCurrentStep('success')
  }

  if (currentStep === 'email') {
    return (
      <div className="space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-bold text-gray-900">
            Forgot password?
          </h1>
          <p className="text-gray-600">
            Enter your email to reset your password
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Email Field */}
          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-medium text-gray-700">
              Email
            </Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                className={`pl-10 h-11 border-gray-300 focus:border-blue-500 focus:ring-blue-500 ${
                  errors.email ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : ''
                }`}
                {...register('email')}
              />
            </div>
            {errors.email && (
              <p className="text-sm text-red-600">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={!isValid || isLoading}
            className="w-full h-11 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Sending...</span>
              </div>
            ) : (
              'Send reset email'
            )}
          </Button>
        </form>

        {/* Back to Sign In */}
        <div className="text-center pt-4">
          <Link 
            href="/auth/login" 
            className="inline-flex items-center space-x-2 text-sm text-gray-600 hover:text-gray-800"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to sign in</span>
          </Link>
        </div>
      </div>
    )
  }

  if (currentStep === 'sent') {
    return (
      <div className="space-y-6">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
            <Mail className="w-8 h-8 text-blue-600" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-gray-900">
              Check your email
            </h1>
            <p className="text-gray-600">
              We&apos;ve sent a password reset link to
            </p>
            <p className="text-sm font-medium text-gray-900">
              {userEmail}
            </p>
          </div>
        </div>

        {/* Instructions */}
        <div className="bg-gray-50 rounded-lg p-4">
          <p className="text-sm text-gray-700 text-center">
            Didn&apos;t receive the email? Check your spam folder or try again.
          </p>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <Button
            onClick={handleResendEmail}
            disabled={isLoading}
            variant="outline"
            className="w-full h-11"
          >
            {isLoading ? (
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 border-2 border-gray-600 border-t-transparent rounded-full animate-spin" />
                <span>Sending...</span>
              </div>
            ) : (
              'Resend email'
            )}
          </Button>

          <div className="text-center">
            <Link 
              href="/auth/login" 
              className="inline-flex items-center space-x-2 text-sm text-gray-600 hover:text-gray-800"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to sign in</span>
            </Link>
          </div>
        </div>

        {/* Demo Button */}
        <div className="pt-4 border-t border-gray-200">
          <Button
            onClick={handleResetSuccess}
            variant="ghost"
            className="w-full text-xs text-gray-500"
          >
            [Demo] Simulate successful reset
          </Button>
        </div>
      </div>
    )
  }

  if (currentStep === 'success') {
    return (
      <div className="space-y-6">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-gray-900">
              Password reset successful
            </h1>
            <p className="text-gray-600">
              Your password has been successfully reset.
            </p>
          </div>
        </div>

        {/* Continue Button */}
        <Button
          asChild
          className="w-full h-11 bg-blue-600 hover:bg-blue-700"
        >
          <Link href="/auth/login">
            Continue to sign in
          </Link>
        </Button>
      </div>
    )
  }

  return null
}