'use client'

import { useRouter } from 'next/navigation'
import { FormModal } from '@/components/forms/form-modal'
import { homeFormConfig, customSoftwareFormConfig, odooFormConfig, aiAutomationFormConfig, apiIntegrationFormConfig, softwareConsultingFormConfig, customApplicationFormConfig, portalDevelopmentFormConfig } from '@/lib/form-configs'

export default function QualifyPage() {
  const router = useRouter()

  const handleFormComplete = async (formData: any) => {
    console.log('Form submitted:', formData)
    
    // Submit to API
    try {
      const response = await fetch('/api/forms/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      
      if (response.ok) {
        // Redirect to thank you page with form type
        router.push(`/qualify/thank-you?formType=${formData.formType}`)
      }
    } catch (error) {
      console.error('Form submission error:', error)
    }
  }

  return (
    <div className="min-h-screen bg-background py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-foreground mb-4">Qualification Forms</h1>
        <p className="text-lg text-foreground/60 mb-12">Test all form configurations below</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Home Form */}
          <div className="p-6 border border-border rounded-lg bg-background/50 backdrop-blur">
            <h2 className="text-xl font-semibold text-foreground mb-2">{homeFormConfig.title}</h2>
            <p className="text-sm text-foreground/60 mb-4">{homeFormConfig.description}</p>
            <FormModal
              config={homeFormConfig}
              onComplete={handleFormComplete}
              triggerLabel="Start Home Qualification"
            />
          </div>

          {/* Custom Software Form */}
          <div className="p-6 border border-border rounded-lg bg-background/50 backdrop-blur">
            <h2 className="text-xl font-semibold text-foreground mb-2">{customSoftwareFormConfig.title}</h2>
            <p className="text-sm text-foreground/60 mb-4">{customSoftwareFormConfig.description}</p>
            <FormModal
              config={customSoftwareFormConfig}
              onComplete={handleFormComplete}
              triggerLabel="Start Custom Software Qualification"
            />
          </div>

          {/* Odoo Form */}
          <div className="p-6 border border-border rounded-lg bg-background/50 backdrop-blur">
            <h2 className="text-xl font-semibold text-foreground mb-2">{odooFormConfig.title}</h2>
            <p className="text-sm text-foreground/60 mb-4">{odooFormConfig.description}</p>
            <FormModal
              config={odooFormConfig}
              onComplete={handleFormComplete}
              triggerLabel="Start Odoo Qualification"
            />
          </div>

          {/* AI Automation Form */}
          <div className="p-6 border border-border rounded-lg bg-background/50 backdrop-blur">
            <h2 className="text-xl font-semibold text-foreground mb-2">{aiAutomationFormConfig.title}</h2>
            <p className="text-sm text-foreground/60 mb-4">{aiAutomationFormConfig.description}</p>
            <FormModal
              config={aiAutomationFormConfig}
              onComplete={handleFormComplete}
              triggerLabel="Start AI Automation Qualification"
            />
          </div>

          {/* API Integration Form */}
          <div className="p-6 border border-border rounded-lg bg-background/50 backdrop-blur">
            <h2 className="text-xl font-semibold text-foreground mb-2">{apiIntegrationFormConfig.title}</h2>
            <p className="text-sm text-foreground/60 mb-4">{apiIntegrationFormConfig.description}</p>
            <FormModal
              config={apiIntegrationFormConfig}
              onComplete={handleFormComplete}
              triggerLabel="Start API Integration Qualification"
            />
          </div>

          {/* Software Development Consulting Form */}
          <div className="p-6 border border-border rounded-lg bg-background/50 backdrop-blur">
            <h2 className="text-xl font-semibold text-foreground mb-2">{softwareConsultingFormConfig.title}</h2>
            <p className="text-sm text-foreground/60 mb-4">{softwareConsultingFormConfig.description}</p>
            <FormModal
              config={softwareConsultingFormConfig}
              onComplete={handleFormComplete}
              triggerLabel="Start Consulting Qualification"
            />
          </div>

          {/* Custom Application Form */}
          <div className="p-6 border border-border rounded-lg bg-background/50 backdrop-blur">
            <h2 className="text-xl font-semibold text-foreground mb-2">{customApplicationFormConfig.title}</h2>
            <p className="text-sm text-foreground/60 mb-4">{customApplicationFormConfig.description}</p>
            <FormModal
              config={customApplicationFormConfig}
              onComplete={handleFormComplete}
              triggerLabel="Start Application Qualification"
            />
          </div>

          {/* Portal Development Form */}
          <div className="p-6 border border-border rounded-lg bg-background/50 backdrop-blur">
            <h2 className="text-xl font-semibold text-foreground mb-2">{portalDevelopmentFormConfig.title}</h2>
            <p className="text-sm text-foreground/60 mb-4">{portalDevelopmentFormConfig.description}</p>
            <FormModal
              config={portalDevelopmentFormConfig}
              onComplete={handleFormComplete}
              triggerLabel="Start Portal Qualification"
            />
          </div>

          {/* AI Automation Form */}
          <div className="p-6 border border-border rounded-lg bg-background/50 backdrop-blur">
            <h2 className="text-xl font-semibold text-foreground mb-2">{aiAutomationFormConfig.title}</h2>
            <p className="text-sm text-foreground/60 mb-4">{aiAutomationFormConfig.description}</p>
            <FormModal
              config={aiAutomationFormConfig}
              onComplete={handleFormComplete}
              triggerLabel="Start Automation Qualification"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
