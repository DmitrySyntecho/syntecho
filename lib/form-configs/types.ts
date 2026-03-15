export interface Question {
  id: string
  question: string
  type: 'multiple-choice' | 'checkbox' | 'text' | 'email' | 'phone'
  options?: string[]
  placeholder?: string
  helpText?: string
  required?: boolean
}

export interface FormConfig {
  id: string
  title: string
  description?: string
  questions: Question[]
  successHeadline: string
  successMessage: string
  successBullets: string[]
}

export interface FormData {
  [key: string]: string | string[] | undefined
  formType?: string
  submittedAt?: string
}

