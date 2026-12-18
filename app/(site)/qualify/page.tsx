'use client'

import { useRouter } from 'next/navigation'
import { FormModal } from '@/components/forms/form-modal'
import { PageHero } from '@/components/redesign/kit/page-hero'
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
    <>
      <PageHero title="Qualification Forms" description="Test all form configurations below" scene="assessment" />

      <section className="rd rd-white py-24 md:py-28">
        <div className="rd-container grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Home Form */}
          <div className="rd-card rd-card-light flex h-full flex-col items-start gap-3 p-6 md:p-8">
            <h2 className="rd-h3">{homeFormConfig.title}</h2>
            <p className="rd-body mb-3 flex-1" style={{ color: 'var(--rd-text-2)' }}>{homeFormConfig.description}</p>
            <FormModal
              config={homeFormConfig}
              onComplete={handleFormComplete}
              triggerLabel="Start Home Qualification"
            />
          </div>

          {/* Custom Software Form */}
          <div className="rd-card rd-card-light flex h-full flex-col items-start gap-3 p-6 md:p-8">
            <h2 className="rd-h3">{customSoftwareFormConfig.title}</h2>
            <p className="rd-body mb-3 flex-1" style={{ color: 'var(--rd-text-2)' }}>{customSoftwareFormConfig.description}</p>
            <FormModal
              config={customSoftwareFormConfig}
              onComplete={handleFormComplete}
              triggerLabel="Start Custom Software Qualification"
            />
          </div>

          {/* Odoo Form */}
          <div className="rd-card rd-card-light flex h-full flex-col items-start gap-3 p-6 md:p-8">
            <h2 className="rd-h3">{odooFormConfig.title}</h2>
            <p className="rd-body mb-3 flex-1" style={{ color: 'var(--rd-text-2)' }}>{odooFormConfig.description}</p>
            <FormModal
              config={odooFormConfig}
              onComplete={handleFormComplete}
              triggerLabel="Start Odoo Qualification"
            />
          </div>

          {/* AI Automation Form */}
          <div className="rd-card rd-card-light flex h-full flex-col items-start gap-3 p-6 md:p-8">
            <h2 className="rd-h3">{aiAutomationFormConfig.title}</h2>
            <p className="rd-body mb-3 flex-1" style={{ color: 'var(--rd-text-2)' }}>{aiAutomationFormConfig.description}</p>
            <FormModal
              config={aiAutomationFormConfig}
              onComplete={handleFormComplete}
              triggerLabel="Start AI Automation Qualification"
            />
          </div>

          {/* API Integration Form */}
          <div className="rd-card rd-card-light flex h-full flex-col items-start gap-3 p-6 md:p-8">
            <h2 className="rd-h3">{apiIntegrationFormConfig.title}</h2>
            <p className="rd-body mb-3 flex-1" style={{ color: 'var(--rd-text-2)' }}>{apiIntegrationFormConfig.description}</p>
            <FormModal
              config={apiIntegrationFormConfig}
              onComplete={handleFormComplete}
              triggerLabel="Start API Integration Qualification"
            />
          </div>

          {/* Software Development Consulting Form */}
          <div className="rd-card rd-card-light flex h-full flex-col items-start gap-3 p-6 md:p-8">
            <h2 className="rd-h3">{softwareConsultingFormConfig.title}</h2>
            <p className="rd-body mb-3 flex-1" style={{ color: 'var(--rd-text-2)' }}>{softwareConsultingFormConfig.description}</p>
            <FormModal
              config={softwareConsultingFormConfig}
              onComplete={handleFormComplete}
              triggerLabel="Start Consulting Qualification"
            />
          </div>

          {/* Custom Application Form */}
          <div className="rd-card rd-card-light flex h-full flex-col items-start gap-3 p-6 md:p-8">
            <h2 className="rd-h3">{customApplicationFormConfig.title}</h2>
            <p className="rd-body mb-3 flex-1" style={{ color: 'var(--rd-text-2)' }}>{customApplicationFormConfig.description}</p>
            <FormModal
              config={customApplicationFormConfig}
              onComplete={handleFormComplete}
              triggerLabel="Start Application Qualification"
            />
          </div>

          {/* Portal Development Form */}
          <div className="rd-card rd-card-light flex h-full flex-col items-start gap-3 p-6 md:p-8">
            <h2 className="rd-h3">{portalDevelopmentFormConfig.title}</h2>
            <p className="rd-body mb-3 flex-1" style={{ color: 'var(--rd-text-2)' }}>{portalDevelopmentFormConfig.description}</p>
            <FormModal
              config={portalDevelopmentFormConfig}
              onComplete={handleFormComplete}
              triggerLabel="Start Portal Qualification"
            />
          </div>

          {/* AI Automation Form */}
          <div className="rd-card rd-card-light flex h-full flex-col items-start gap-3 p-6 md:p-8">
            <h2 className="rd-h3">{aiAutomationFormConfig.title}</h2>
            <p className="rd-body mb-3 flex-1" style={{ color: 'var(--rd-text-2)' }}>{aiAutomationFormConfig.description}</p>
            <FormModal
              config={aiAutomationFormConfig}
              onComplete={handleFormComplete}
              triggerLabel="Start Automation Qualification"
            />
          </div>
        </div>
      </section>
    </>
  )
}
