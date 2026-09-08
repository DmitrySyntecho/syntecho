import {
  Bot,
  Briefcase,
  Cloud,
  Cpu,
  Database,
  Shield,
  Wifi,
} from 'lucide-react'
import type { EmbeddedSoftwareDevelopmentPageConfig } from '@/components/embedded-software-development/embedded-software-development-page'

const mainTrustStats = [
  { value: '50+ - Embedded Projects Delivered', valueClassName: 'text-xl md:text-2xl' },
  { value: 'Firmware - Bare-Metal to Linux', valueClassName: 'text-base md:text-lg' },
  { value: 'Connectivity - BLE / WiFi / Cellular / LoRa', valueClassName: 'text-base md:text-lg' },
  { value: 'Hardware-Tested - Reliable Under Constraints', valueClassName: 'text-base md:text-lg' },
]

const cityTrustStats = mainTrustStats

const mainPainPoints = [
  { title: 'Firmware fails in the field.', description: 'Race conditions, timing defects, memory issues, and recovery failures may appear only under real load, temperature, power, or connectivity conditions.' },
  { title: 'Hardware and software remain out of sync.', description: 'Board bring-up stalls, drivers behave unpredictably, and issues move between electrical and software teams without a clear owner.' },
  { title: 'Constraints surface too late.', description: 'Memory, processing, power, storage, and real-time limits may not be addressed until the architecture is already difficult and expensive to change.' },
  { title: 'Specialized expertise is missing.', description: 'Firmware, RTOS, driver, and embedded Linux specialists are difficult to hire for a limited product cycle, especially when the work also requires hardware-level debugging.' },
]

const commonTechStack = {
  title: 'Technologies and Platforms We Use',
  tabs: [
    { label: 'Languages', items: ['C', 'C++', 'Rust', 'assembly'] },
    { label: 'RTOS', items: ['FreeRTOS', 'Zephyr', 'ThreadX', 'bare-metal systems'] },
    { label: 'MCUs / SoCs', items: ['ARM Cortex-M and Cortex-A', 'STM32', 'ESP32', 'Nordic', 'NXP'] },
    { label: 'Connectivity', items: ['BLE', 'Wi-Fi', 'cellular', 'LoRa', 'MQTT', 'Thread'] },
    { label: 'Protocols / Buses', items: ['I2C', 'SPI', 'UART', 'CAN', 'USB'] },
    { label: 'Embedded Linux / Tools', items: ['Yocto', 'Buildroot', 'JTAG', 'oscilloscopes', 'HIL rigs'] },
  ],
}

function mainServices() {
  return [
    { title: 'IoT Software Development', description: 'Connected device platforms, firmware-connected applications, and device management systems.', href: '/iot-software-development', icon: Wifi },
    { title: 'Enterprise Software Development', description: 'Large-scale systems and integrations that connect embedded products to business operations.', href: '/enterprise-software-development', icon: Cpu },
    { title: 'Cloud Migration', description: 'Cloud infrastructure for device data, remote monitoring, updates, and connected product platforms.', href: '/cloud-migration', icon: Cloud },
    { title: 'Data Analytics', description: 'Device telemetry, performance monitoring, diagnostics, and operational reporting.', href: '/data-analytics', icon: Database },
    { title: 'AI Software Development', description: 'Predictive maintenance, anomaly detection, and intelligent automation for connected devices.', href: '/ai-software-development', icon: Bot },
    { title: 'IT Security Services', description: 'Protect device data, infrastructure, access, and connected product ecosystems.', href: '/it-security-services', icon: Shield },
  ]
}

function cityServices(citySlug: string) {
  return [
    { title: 'Software Consulting', description: 'Architecture, technical planning, and delivery guidance for embedded and connected-product initiatives.', href: `/software-consulting/${citySlug}`, icon: Briefcase },
    { title: 'Enterprise Software Development', description: 'Large-scale systems and integrations that connect embedded products to business operations.', href: `/enterprise-software-development/${citySlug}`, icon: Cpu },
    { title: 'Cloud Migration', description: 'Cloud infrastructure for device data, remote monitoring, updates, and connected product platforms.', href: `/cloud-migration/${citySlug}`, icon: Cloud },
    { title: 'Data Analytics', description: 'Device telemetry, performance monitoring, diagnostics, and operational reporting.', href: `/data-analytics/${citySlug}`, icon: Database },
    { title: 'AI Software Development', description: 'Predictive maintenance, anomaly detection, and intelligent automation for connected devices.', href: `/ai-software-development/${citySlug}`, icon: Bot },
    { title: 'IT Security Services', description: 'Protect device data, infrastructure, access, and connected product ecosystems.', href: `/it-security-services/${citySlug}`, icon: Shield },
  ]
}

const mainDifferentiators = [
  { title: 'Embedded Engineers', description: 'Engineers experienced with firmware, RTOS platforms, board bring-up, low-level debugging, datasheets, JTAG, oscilloscopes, and device-level constraints.' },
  { title: 'Hardware-Software Integration', description: 'Firmware, drivers, and board support are developed against the real hardware so electrical, timing, and software issues can be resolved together.' },
  { title: 'Resource-Aware Architecture', description: 'Memory, power, processing, storage, and real-time budgets are incorporated into the architecture from the beginning rather than treated as late-stage optimization tasks.' },
  { title: 'Reliability & Testing', description: 'Firmware is exercised on hardware under relevant load, power, connectivity, and recovery conditions before release.' },
]

const mainProcess = [
  { number: '01', title: 'Discovery & Hardware Scope', description: 'We review the device, hardware status, MCU or SoC, interfaces, constraints, connectivity, testing needs, and release requirements. Deliverable: an embedded software scope.' },
  { number: '02', title: 'Architecture & Board Bring-Up', description: 'We define the firmware architecture, interfaces, boot flow, memory model, and development environment, then bring up the board when required. Deliverable: technical architecture and validated hardware access.' },
  { number: '03', title: 'Firmware in Sprints', description: 'We develop firmware iteratively on target hardware, with working functionality reviewed throughout the engagement. Deliverable: tested firmware increments at the end of each sprint.' },
  { number: '04', title: 'Integrate & Test on Hardware', description: 'Drivers, connectivity, system components, and external services are integrated and tested, including HIL testing where appropriate. Deliverable: an integrated, hardware-tested build.' },
  { number: '05', title: 'Release & Support', description: 'We complete validation, release preparation, and production handoff. Deliverable: production firmware, OTA support when required, and a defined support plan or SLA.' },
]

export const embeddedMainFaqs = [
  {
    question: "What's the difference between embedded software, general software development, and IoT?",
    answer:
      'Embedded software runs on the device itself and is written for specific hardware, resource limits, and timing requirements. General software development usually focuses on web, mobile, or business applications with different operating assumptions and failure modes. IoT is a category within embedded development: connected devices where firmware, networking, and cloud services must work together.',
  },
  {
    question: 'What platforms and MCUs do you work with?',
    answer:
      'We work with ARM Cortex-M and Cortex-A platforms, STM32, ESP32, Nordic, NXP, and other MCU and SoC families, using bare-metal systems, RTOS environments, or embedded Linux as the project requires. The exact architecture is selected based on the device, performance needs, power budget, and available toolchain.',
  },
  {
    question: 'What exactly do you build?',
    answer:
      'We build firmware, RTOS-based systems, device drivers and board support packages, IoT connectivity stacks, and embedded Linux software. Engagements can cover the complete device software stack or specific layers within an existing product.',
  },
  {
    question: 'What connectivity do you support?',
    answer:
      'We support BLE, Wi-Fi, cellular, LoRa, Thread, MQTT, and related device-to-cloud integrations. Connectivity is designed and tested around real operating conditions such as weak signals, intermittent networks, power cycles, retries, and field updates.',
  },
  {
    question: 'Do you handle safety and certification requirements?',
    answer:
      'We can structure firmware development to support certification paths such as IEC 61508, ISO 26262, DO-178C, and IEC 62304. That includes documentation, traceability, testing, and development controls appropriate to the project. Certification applies to the final product and process, so standards are treated as engineering requirements rather than certifications held by the software alone.',
  },
  {
    question: 'Can you perform board bring-up or port legacy firmware?',
    answer:
      'Yes. We handle board bring-up for new hardware, port firmware between MCUs or RTOS platforms, and modernize legacy codebases. The migration scope includes dependencies, hardware interfaces, test coverage, and validation requirements.',
  },
  {
    question: 'How do you handle embedded security?',
    answer:
      'We design for secure boot, encrypted storage and transport, signed firmware and OTA updates, controlled recovery paths, and appropriately controlled device access. Security depends on the complete product, including its hardware, provisioning, backend, and update process, so requirements are defined during architecture rather than presented as a blanket guarantee.',
  },
  {
    question: 'How do we start?',
    answer:
      'Start with a free scoping consultation. We review the device, MCU or SoC, hardware status, resource constraints, connectivity, testing needs, and release requirements, then translate them into an embedded scope and estimate.',
  },
]

export const embeddedMainPageConfig: EmbeddedSoftwareDevelopmentPageConfig = {
  hero: {
    breadcrumbLabel: 'Embedded Software Development',
    badge: 'Embedded Software Development',
    heading: 'Embedded Software Development Company for Firmware & IoT Systems in United States',
    description:
      'Syntecho is an embedded software development company that builds firmware, RTOS-based software, device drivers, connectivity, and embedded Linux software around the hardware, resource limits, and operating conditions of each device. Each system is engineered for real-time behavior, reliability, efficient resource use, and validation on target hardware.',
    bullets: [
      'Firmware, RTOS, bare-metal systems, and device drivers',
      'IoT connectivity through BLE, Wi-Fi, cellular, LoRa, and related protocols',
      'Resource-aware software tested on real hardware',
    ],
    ctaLabel: 'Talk to Us About Your Device',
    ctaMicrocopy: 'Embedded engineers - Hardware-tested - Free scoping consultation',
    trustStats: mainTrustStats,
  },
  trustLine:
    'Embedded software only matters if it runs reliably on real hardware. So we build for constraints and test on the device first.',
  painPoints: {
    title: 'When Firmware Is the Hard Part',
    description:
      'Embedded projects are sensitive to timing, hardware behavior, resource limits, and field conditions. Assumptions that are harmless in application development can become crashes, unstable connectivity, power problems, or missed release dates on a device.',
    items: mainPainPoints,
    footer:
      'Embedded engineering addresses these risks with software designed for the target hardware, developed against defined constraints, and validated on the device before release.',
  },
  services: {
    title: 'Our Embedded Technology Services',
    description:
      'Beyond embedded software - the IoT, cloud, data, security, and product engineering services that help connected systems work reliably.',
    items: mainServices(),
  },
  differentiators: {
    title: 'Why Teams Choose Syntecho for Embedded Systems',
    items: mainDifferentiators,
  },
  process: {
    title: 'How We Work',
    steps: mainProcess,
  },
  techStack: commonTechStack,
  caseStudy: {
    title: 'Review Firmware, Device Integration, and Connected Product Delivery Work',
    description:
      'See how Syntecho supports embedded teams with firmware, hardware integration, connectivity, and production-ready device software.',
    href: '/work',
    ctaLabel: 'View Case Studies',
  },
  faq: {
    title: 'Questions About Embedded Software Development',
    items: embeddedMainFaqs,
  },
  finalCta: {
    title: 'Build Firmware That Makes Your Hardware Work.',
    description:
      "Tell us about your device, hardware status, constraints, connectivity, and testing requirements. We'll scope the embedded work and build software designed to run reliably on real hardware.",
    ctaLabel: 'Talk to Us About Your Device',
  },
}

const cityContent = {
  chicago: {
    description:
      'For Chicago manufacturers, machinery companies, logistics operators, and connected-product teams, firmware has to perform within real hardware limits and real operating conditions. Syntecho provides embedded software development in Chicago, building firmware, RTOS-based software, device drivers, industrial connectivity, and embedded Linux around the hardware, control requirements, resource limits, and release needs of each device.',
    bullets: [
      'Firmware, RTOS, bare-metal systems, and device drivers',
      'Industrial and IoT connectivity through BLE, Wi-Fi, cellular, LoRa, CAN, Modbus, and related protocols',
      'Resource-aware software tested on real hardware',
    ],
    painDescription:
      'Whether the target is a machine controller, fleet telematics unit, sensor node, or connected industrial device, embedded development is sensitive to timing, resource limits, vibration, temperature, electrical conditions, and field connectivity. Assumptions that are harmless in application development can become unstable equipment, delayed pilot lines, retrofit complications, or missed delivery dates.',
    painItems: [
      { title: 'Firmware fails outside the bench environment.', description: 'Race conditions, timing defects, memory issues, and recovery failures may appear only under production load, temperature, vibration, electrical noise, or intermittent connectivity.' },
      { title: 'Hardware and software remain out of sync.', description: 'Board bring-up stalls, drivers behave unpredictably, and unresolved issues move between electrical and software teams while pilot, retrofit, or delivery schedules slip.' },
      { title: 'Constraints surface after hardware decisions are locked.', description: 'Real-time control loops, memory ceilings, processing limits, and power budgets may not be addressed until boards are ordered and the architecture is expensive to change.' },
      { title: 'Specialized industrial expertise is difficult to staff.', description: 'Chicago has a broad application-development market, but firmware, RTOS, driver, embedded Linux, and industrial-protocol work requires a different engineering skill set, often for a limited product cycle.' },
    ],
    painFooter:
      'Embedded engineering addresses these risks with software designed for the target hardware, developed against defined control and resource constraints, integrated with the required industrial and cloud connectivity, and validated on the device before release.',
    differentiators: [
      { title: 'Embedded Engineers', description: 'Engineers experienced with firmware, RTOS platforms, board bring-up, low-level debugging, datasheets, JTAG, oscilloscopes, and device-level constraints.' },
      { title: 'Hardware-Software Integration', description: 'Firmware, drivers, and board support are developed against the real hardware so electrical, timing, and software issues can be resolved together.' },
      { title: 'Resource-Aware Architecture', description: 'Memory, power, processing, storage, and real-time budgets are incorporated into the architecture from the beginning rather than treated as late-stage optimization tasks.' },
      { title: 'Reliability & Testing', description: 'Firmware is exercised on hardware under relevant load, temperature, vibration, power, connectivity, and recovery conditions before release.' },
    ],
    process: [
      { number: '01', title: 'Discovery & Hardware Scope', description: 'We review the device, hardware status, MCU or SoC, interfaces, control requirements, constraints, connectivity, operating environment, testing needs, and release requirements. Deliverable: an embedded software scope.' },
      { number: '02', title: 'Architecture & Board Bring-Up', description: 'We define the firmware architecture, interfaces, boot flow, memory model, timing model, and development environment, then bring up the board when required. Deliverable: technical architecture and validated hardware access.' },
      { number: '03', title: 'Firmware in Sprints', description: 'We develop firmware iteratively on target hardware from the first sprint. Deliverable: working firmware at the end of each sprint.' },
      { number: '04', title: 'Integrate & Test on Hardware', description: 'Drivers, control logic, connectivity, system components, and external services are integrated and tested, including HIL testing where appropriate. Deliverable: an integrated, hardware-tested build.' },
      { number: '05', title: 'Release & Support', description: 'We complete validation, release preparation, and production handoff. Deliverable: production firmware, OTA support when required, and an agreed support plan or SLA.' },
    ],
    finalTitle: 'Build Firmware That Makes Your Hardware Work in Chicago.',
    finalDescription:
      "Tell us about your device, hardware status, operating environment, constraints, connectivity, and testing requirements. We'll scope the embedded work and build software designed to run reliably on real hardware.",
  },
  cleveland: {
    description:
      'For Cleveland manufacturers, medical device teams, automotive suppliers, and connected-product companies, firmware has to perform within real hardware limits and support a product that can be validated, shipped, and maintained economically. Syntecho provides embedded software development in Cleveland, building firmware, RTOS-based software, device drivers, connectivity, and embedded Linux around the hardware, resource constraints, validation needs, and release requirements of each device.',
    bullets: [
      'Firmware, RTOS, bare-metal systems, and device drivers',
      'IoT and device connectivity through BLE, Wi-Fi, cellular, LoRa, CAN, Modbus, and related protocols',
      'Resource-aware software tested on real hardware',
    ],
    painDescription:
      'Whether the target is an industrial controller, medical device, automotive module, or connected product, embedded development is sensitive to timing, resource limits, hardware behavior, and validation requirements. Assumptions that are harmless in application development can become field failures, warranty returns, delayed verification, or an expensive board respin.',
    painItems: [
      { title: 'Firmware fails after deployment.', description: 'Race conditions, memory issues, timing defects, and recovery failures can surface only under sustained load, unstable power, environmental stress, or real operating cycles, turning into RMAs and support costs.' },
      { title: 'Hardware and software remain out of sync.', description: 'Board bring-up stalls, drivers behave unpredictably, and unresolved issues move between electrical and software teams while the project burn rate continues.' },
      { title: 'Constraints surface after hardware decisions are locked.', description: 'Memory ceilings, power budgets, processing limits, and real-time deadlines may not be addressed until boards are ordered and the architecture is expensive to change.' },
      { title: 'Specialized embedded expertise is difficult to staff.', description: 'Cleveland has strong manufacturing, medical, and automotive engineering talent, but firmware, RTOS, driver, and embedded Linux work requires a narrower skill set, often for a limited product cycle.' },
    ],
    painFooter:
      'Embedded engineering addresses these risks with software designed for the target hardware, developed against defined constraints, integrated with the required systems, and validated on the device before release.',
    differentiators: [
      { title: 'Embedded Engineers', description: 'Engineers experienced with firmware, RTOS platforms, board bring-up, low-level debugging, datasheets, JTAG, oscilloscopes, and device-level constraints.' },
      { title: 'Hardware-Software Integration', description: 'Firmware, drivers, and board support are developed against the real hardware so electrical, timing, and software issues can be resolved together.' },
      { title: 'Resource-Aware Architecture', description: 'Memory, power, processing, storage, and real-time budgets are incorporated into the architecture from the beginning rather than treated as late-stage optimization tasks.' },
      { title: 'Reliability & Testing', description: 'Firmware is exercised on hardware under relevant load, temperature, power, connectivity, and recovery conditions before release.' },
    ],
    process: [
      { number: '01', title: 'Discovery & Hardware Scope', description: 'We review the device, hardware status, MCU or SoC, interfaces, constraints, connectivity, operating environment, testing needs, and release requirements. Deliverable: an embedded software scope.' },
      { number: '02', title: 'Architecture & Board Bring-Up', description: 'We define the firmware architecture, interfaces, boot flow, memory model, timing model, and development environment, then bring up the board when required. Deliverable: technical architecture and validated hardware access.' },
      { number: '03', title: 'Firmware in Sprints', description: 'We develop firmware iteratively on target hardware from the first sprint. Deliverable: working firmware at the end of each sprint.' },
      { number: '04', title: 'Integrate & Test on Hardware', description: 'Drivers, connectivity, system components, and external services are integrated and tested, including HIL testing where appropriate. Deliverable: an integrated, hardware-tested build.' },
      { number: '05', title: 'Release & Support', description: 'We complete validation, release preparation, and production handoff. Deliverable: production firmware, OTA support when required, and an agreed support plan or SLA.' },
    ],
    finalTitle: 'Build Firmware That Makes Your Hardware Work in Cleveland.',
    finalDescription:
      "Tell us about your device, hardware status, operating environment, constraints, connectivity, and testing requirements. We'll scope the embedded work and build software designed to run reliably on real hardware.",
  },
  dallas: {
    description:
      'For Dallas teams building telecom equipment, industrial electronics, robotics, and connected devices, firmware has to move from prototype to production without breaking timing, memory, power, connectivity, or unit-cost targets. Syntecho provides embedded software development in Dallas, building firmware, RTOS-based software, device drivers, connectivity, and embedded Linux around the hardware, BOM, production volume, validation needs, and release requirements of each device.',
    bullets: [
      'Firmware, RTOS, bare-metal systems, and device drivers',
      'IoT and device connectivity through BLE, Wi-Fi, cellular, LoRa, CAN, Modbus, and related protocols',
      'Resource-aware software tested on real hardware from prototype through production',
    ],
    painDescription:
      'Whether the target is telecom equipment, industrial electronics, robotics, or a connected device, the transition from prototype to production exposes timing, resource, hardware, provisioning, and validation risks. Assumptions that hold on a small test batch can become field failures, missed production windows, margin pressure, or expensive redesigns at volume.',
    painItems: [
      { title: 'Firmware fails at scale.', description: 'Race conditions, timing defects, and memory issues may surface only across larger production runs, where component variation turns rare prototype behavior into recurring support and warranty costs.' },
      { title: 'Hardware and software remain out of sync.', description: 'Board bring-up stalls, drivers behave unpredictably, and unresolved issues move between electrical and software teams while validation gates slip and contract manufacturing schedules remain fixed.' },
      { title: 'Constraints surface after hardware decisions are locked.', description: 'A larger MCU may solve a memory problem on the bench but undermine the production BOM. Power, processing, storage, and real-time limits have to be addressed before the hardware and cost structure are fixed.' },
      { title: 'Specialized embedded expertise is difficult to staff.', description: 'Dallas has deep telecom, semiconductor, aerospace, and industrial engineering talent, but firmware, RTOS, driver, and embedded Linux work requires a narrower skill set, often for a limited product cycle.' },
    ],
    painFooter:
      'Embedded engineering addresses these risks with software designed for the target hardware and BOM, developed against defined constraints, integrated with production and provisioning needs, and validated on real devices before release.',
    differentiators: [
      { title: 'Embedded Engineers', description: 'Engineers experienced with firmware, RTOS platforms, board bring-up, low-level debugging, datasheets, JTAG, oscilloscopes, and device-level constraints.' },
      { title: 'Hardware-Software Integration', description: 'Firmware, drivers, and board support are developed against the real hardware so electrical, timing, and software issues can be resolved together before they delay validation or production.' },
      { title: 'Resource-Aware Architecture', description: 'Memory, power, processing, storage, component cost, and real-time budgets are incorporated into the architecture from the beginning rather than treated as late-stage optimization tasks.' },
      { title: 'Reliability & Testing', description: 'Firmware is exercised on hardware under relevant load, power, connectivity, recovery, and production-use conditions before release.' },
    ],
    process: [
      { number: '01', title: 'Discovery & Hardware Scope', description: 'We review the device, hardware status, MCU or SoC, interfaces, constraints, connectivity, production volume, testing needs, and release requirements. Deliverable: an embedded software scope.' },
      { number: '02', title: 'Architecture & Board Bring-Up', description: 'We define the firmware architecture, interfaces, boot flow, memory model, timing model, and development environment, then bring up the board when required. Deliverable: technical architecture and validated hardware access.' },
      { number: '03', title: 'Firmware in Sprints', description: 'We develop firmware iteratively on target hardware from the first sprint. Deliverable: working firmware at the end of each sprint.' },
      { number: '04', title: 'Integrate & Test on Hardware', description: 'Drivers, connectivity, system components, provisioning flows, and external services are integrated and tested, including HIL testing where appropriate. Deliverable: an integrated, hardware-tested build.' },
      { number: '05', title: 'Release & Support', description: 'We complete validation, release preparation, and production handoff. Deliverable: production firmware, OTA support when required, and an agreed support plan or SLA.' },
    ],
    finalTitle: 'Build Firmware That Makes Your Hardware Work in Dallas.',
    finalDescription:
      "Tell us about your device, hardware status, production target, constraints, connectivity, and testing requirements. We'll scope the embedded work and build software designed to run reliably on real hardware from prototype through production.",
  },
  houston: {
    description:
      'For Houston teams building industrial equipment, energy technology, sensor systems, and connected products, firmware has to perform within real hardware limits and real field conditions. Syntecho provides embedded software development in Houston, building firmware, RTOS-based software, device drivers, field connectivity, and embedded Linux around the hardware, power profile, resource constraints, and release needs of each device.',
    bullets: [
      'Firmware, RTOS, bare-metal systems, and device drivers',
      'Field and IoT connectivity through BLE, Wi-Fi, cellular, LoRa, CAN, Modbus, and related protocols',
      'Resource-aware software tested on real hardware',
    ],
    painDescription:
      'Whether the target is a field sensor, remote monitoring unit, industrial controller, or medical device, embedded development is sensitive to timing, resource limits, heat, power availability, hardware behavior, and field connectivity. Assumptions that are harmless in application development can become unstable devices, delayed pilots, costly site visits, or missed release dates.',
    painItems: [
      { title: 'Firmware fails outside the lab.', description: 'Race conditions, timing defects, memory issues, and recovery failures may appear only under sustained load, high temperatures, unstable power, or intermittent connectivity.' },
      { title: 'Hardware and software remain out of sync.', description: 'Board bring-up stalls, drivers behave unpredictably, and unresolved issues move between electrical and software teams while field pilots, validation, or delivery schedules slip.' },
      { title: 'Constraints surface after hardware decisions are locked.', description: 'Battery-life targets, memory ceilings, processing limits, and real-time deadlines may not be addressed until boards are ordered and the architecture is expensive to change.' },
      { title: 'Specialized embedded expertise is difficult to staff.', description: 'Houston has a strong engineering market, but firmware, RTOS, driver, embedded Linux, and field connectivity work requires a narrower skill set, often for a limited product cycle.' },
    ],
    painFooter:
      'Embedded engineering addresses these risks with software designed for the target hardware, developed against defined resource and operating constraints, integrated with the required field connectivity, and validated on the device before release.',
    differentiators: [
      { title: 'Embedded Engineers', description: 'Engineers experienced with firmware, RTOS platforms, board bring-up, low-level debugging, datasheets, JTAG, oscilloscopes, and device-level constraints.' },
      { title: 'Hardware-Software Integration', description: 'Firmware, drivers, and board support are developed against the real hardware so electrical, timing, and software issues can be resolved together.' },
      { title: 'Resource-Aware Architecture', description: 'Memory, power, processing, storage, and real-time budgets are incorporated into the architecture from the beginning rather than treated as late-stage optimization tasks.' },
      { title: 'Reliability & Testing', description: 'Firmware is exercised on hardware under relevant load, temperature, power, connectivity, and recovery conditions before release.' },
    ],
    process: [
      { number: '01', title: 'Discovery & Hardware Scope', description: 'We review the device, hardware status, MCU or SoC, interfaces, constraints, connectivity, operating environment, testing needs, and release requirements. Deliverable: an embedded software scope.' },
      { number: '02', title: 'Architecture & Board Bring-Up', description: 'We define the firmware architecture, interfaces, boot flow, memory model, timing model, and development environment, then bring up the board when required. Deliverable: technical architecture and validated hardware access.' },
      { number: '03', title: 'Firmware in Sprints', description: 'We develop firmware iteratively on target hardware from the first sprint. Deliverable: working firmware at the end of each sprint.' },
      { number: '04', title: 'Integrate & Test on Hardware', description: 'Drivers, connectivity, system components, and external services are integrated and tested, including HIL testing where appropriate. Deliverable: an integrated, hardware-tested build.' },
      { number: '05', title: 'Release & Support', description: 'We complete validation, release preparation, and production handoff. Deliverable: production firmware, OTA support when required, and an agreed support plan or SLA.' },
    ],
    finalTitle: 'Build Firmware That Makes Your Hardware Work in Houston.',
    finalDescription:
      "Tell us about your device, hardware status, operating environment, constraints, connectivity, and testing requirements. We'll scope the embedded work and build software designed to run reliably on real hardware.",
  },
  'new-york': {
    description:
      'For New York teams building medical devices, payment hardware, robotics, and connected products, firmware has to perform within real hardware limits and real operating conditions. Syntecho provides embedded software development in New York, building firmware, RTOS-based software, device drivers, connectivity, and embedded Linux around the hardware, resource limits, and release requirements of each device.',
    bullets: [
      'Firmware, RTOS, bare-metal systems, and device drivers',
      'IoT connectivity through BLE, Wi-Fi, cellular, LoRa, and related protocols',
      'Resource-aware software tested on real hardware',
    ],
    painDescription:
      'Whether the product is a medical wearable, payment terminal, robot, or connected consumer device, embedded development is sensitive to timing, resource limits, hardware behavior, and field conditions. Assumptions that are harmless in application development can become unstable devices, delayed pilots, or missed certification and release windows.',
    painItems: [
      { title: 'Firmware fails outside the lab.', description: 'Race conditions, timing defects, memory issues, and recovery failures may appear only under real load, temperature, power, or connectivity conditions.' },
      { title: 'Hardware and software remain out of sync.', description: 'Board bring-up stalls, drivers behave unpredictably, and unresolved issues move between electrical and software teams while the schedule slips.' },
      { title: 'Constraints surface after hardware decisions are locked.', description: 'Battery targets, memory ceilings, processing limits, and real-time deadlines may not be addressed until boards are ordered and the architecture is expensive to change.' },
      { title: 'Specialized expertise is difficult to staff.', description: 'New York has a broad application-development market, but firmware, RTOS, driver, and embedded Linux work requires a different engineering skill set, often for a limited product cycle.' },
    ],
    painFooter:
      'Embedded engineering addresses these risks with software designed for the target hardware, developed against defined constraints, integrated with the required connectivity, and validated on the device before release.',
    differentiators: [
      { title: 'Embedded Engineers', description: 'Engineers experienced with firmware, RTOS platforms, board bring-up, low-level debugging, datasheets, JTAG, oscilloscopes, and device-level constraints.' },
      { title: 'Hardware-Software Integration', description: 'Firmware, drivers, and board support are developed against the real hardware so electrical, timing, and software issues can be resolved together.' },
      { title: 'Resource-Aware Architecture', description: 'Memory, power, processing, storage, and real-time budgets are incorporated into the architecture from the beginning rather than treated as late-stage optimization tasks.' },
      { title: 'Reliability & Testing', description: 'Firmware is exercised on hardware under relevant load, power, connectivity, and recovery conditions before release.' },
    ],
    process: [
      { number: '01', title: 'Discovery & Hardware Scope', description: 'We review the device, hardware status, MCU or SoC, interfaces, constraints, connectivity, testing needs, and release requirements. Deliverable: an embedded software scope.' },
      { number: '02', title: 'Architecture & Board Bring-Up', description: 'We define the firmware architecture, interfaces, boot flow, memory model, and development environment, then bring up the board when required. Deliverable: technical architecture and validated hardware access.' },
      { number: '03', title: 'Firmware in Sprints', description: 'We develop firmware iteratively on target hardware from the first sprint. Deliverable: working firmware at the end of each sprint.' },
      { number: '04', title: 'Integrate & Test on Hardware', description: 'Drivers, connectivity, system components, and external services are integrated and tested, including HIL testing where appropriate. Deliverable: an integrated, hardware-tested build.' },
      { number: '05', title: 'Release & Support', description: 'We complete validation, release preparation, and production handoff. Deliverable: production firmware, OTA support when required, and an agreed support plan or SLA.' },
    ],
    finalTitle: 'Build Firmware That Makes Your New York Hardware Work.',
    finalDescription:
      "Tell us about your device, hardware status, constraints, connectivity, and testing requirements. We'll scope the embedded work and build software designed to run reliably on real hardware.",
  },
}

function cityFaqs(citySlug: string) {
  const common = [
    {
      question: "What's the difference between embedded software, general software development, and IoT?",
      answer:
        'Embedded software runs on the device itself and is written for specific hardware, resource limits, and timing requirements. General software development usually focuses on web, mobile, or business applications with different operating assumptions and failure modes. IoT is a category within embedded development: connected devices where firmware, networking, and cloud services must work together.',
    },
    {
      question: 'What platforms and MCUs do you work with?',
      answer:
        'We work with ARM Cortex-M and Cortex-A platforms, STM32, ESP32, Nordic, NXP, and other MCU and SoC families, using bare-metal systems, RTOS environments, or embedded Linux as the project requires. The architecture is selected based on the device, performance needs, power budget, and available toolchain.',
    },
    {
      question: 'What exactly do you build?',
      answer:
        'We build firmware, RTOS-based systems, device drivers and board support packages, IoT connectivity stacks, and embedded Linux software. Engagements can cover the complete device software stack or specific layers within an existing product.',
    },
  ]

  const citySpecific: Record<string, EmbeddedSoftwareDevelopmentPageConfig['faq']['items']> = {
    chicago: [
      ...common,
      {
        question: 'What connectivity and industrial protocols do you support?',
        answer:
          'We support BLE, Wi-Fi, cellular, LoRa, Thread, MQTT, CAN, Modbus, and related serial and device-to-cloud integrations. Connectivity is designed and tested around real operating conditions such as weak signals, intermittent networks, electrical noise, power cycles, retries, and field updates.',
      },
      {
        question: 'Do you handle safety and certification requirements?',
        answer:
          'We can structure firmware development to support certification paths such as IEC 61508, ISO 26262, DO-178C, and IEC 62304. That includes documentation, traceability, testing, and development controls appropriate to the project. For Chicago machinery and industrial control programs, IEC 61508 may shape the architecture and development process. Certification applies to the final product and process, so standards are treated as engineering requirements rather than certifications held by the software alone.',
      },
      {
        question: 'Can you perform board bring-up or port legacy firmware?',
        answer:
          'Yes. We handle board bring-up for new hardware, port firmware between MCUs or RTOS platforms, and modernize legacy codebases. The migration scope includes dependencies, hardware interfaces, test coverage, and validation requirements.',
      },
      {
        question: 'How do you handle embedded security and field updates?',
        answer:
          'We design for secure boot, encrypted storage and transport, signed firmware and OTA updates, controlled recovery paths, and device access controls appropriate to the product. For fleet and plant deployments, update and recovery flows are designed to reduce the risk of devices becoming unavailable after a failed update. Security depends on the complete product, including its hardware, provisioning, backend, and update process, so it is not presented as a blanket guarantee.',
      },
      {
        question: 'How do we start?',
        answer:
          'Start with a free scoping consultation. We review the device, MCU or SoC, hardware status, resource constraints, connectivity, testing needs, operating environment, and release requirements, then translate them into an embedded scope and estimate. For teams evaluating an embedded software development company in Chicago, the consultation helps determine the required firmware, integration, testing, and release work.',
      },
    ],
    cleveland: [
      ...common,
      {
        question: 'What connectivity and industrial protocols do you support?',
        answer:
          'We support BLE, Wi-Fi, cellular, LoRa, Thread, MQTT, CAN, Modbus, and related serial and device-to-cloud integrations. Connectivity is designed and tested around real operating conditions such as weak networks, power cycles, retries, buffering, and recovery behavior.',
      },
      {
        question: 'Do you handle safety and certification requirements?',
        answer:
          'We can structure firmware development to support certification paths such as IEC 61508, ISO 26262, DO-178C, and IEC 62304. That includes documentation, traceability, testing, and development controls appropriate to the project. For Cleveland medical device programs, IEC 62304 may shape the software lifecycle; for automotive programs, ISO 26262 may be relevant. Certification applies to the final product and process, so standards are treated as engineering requirements rather than certifications held by the software alone.',
      },
      {
        question: 'Can you perform board bring-up or port legacy firmware?',
        answer:
          'Yes. We handle board bring-up for new hardware, port firmware between MCUs or RTOS platforms, and modernize legacy codebases. The migration scope includes dependencies, hardware interfaces, test coverage, and validation requirements.',
      },
      {
        question: 'How do you handle embedded security and field updates?',
        answer:
          'We design for secure boot, encrypted storage and transport, signed firmware and OTA updates, controlled recovery paths, and device access controls appropriate to the product. Update and recovery flows are designed to reduce the risk of devices becoming unavailable after a failed update. Security depends on the complete product, including its hardware, provisioning, backend, and update process, so it is not presented as a blanket guarantee.',
      },
      {
        question: 'How do we start?',
        answer:
          'Start with a free scoping consultation. We review the device, MCU or SoC, hardware status, resource constraints, connectivity, testing needs, operating environment, and release requirements, then translate them into an embedded scope and estimate. For teams evaluating an embedded software development company in Cleveland, the consultation provides a clear scope so they can assess the expected payback before committing.',
      },
    ],
    dallas: [
      ...common,
      {
        question: 'What connectivity and industrial protocols do you support?',
        answer:
          'We support BLE, Wi-Fi, cellular, LoRa, Thread, MQTT, CAN, Modbus, and related serial and device-to-cloud integrations. Connectivity is designed and tested for production use, including provisioning, retries, buffering, recovery behavior, intermittent networks, and large device fleets.',
      },
      {
        question: 'Do you handle safety and certification requirements?',
        answer:
          'We can structure firmware development to support certification paths such as IEC 61508, ISO 26262, DO-178C, and IEC 62304. That includes documentation, traceability, testing, and development controls appropriate to the project. For Dallas automotive programs, ISO 26262 may shape the development process; for aerospace-related programs, DO-178C requirements may be relevant. Certification applies to the final product and process, so standards are treated as engineering requirements rather than certifications held by the software alone.',
      },
      {
        question: 'Can you perform board bring-up or port legacy firmware?',
        answer:
          'Yes. We handle board bring-up for new hardware, port firmware between MCUs or RTOS platforms, and modernize legacy codebases. The migration scope includes dependencies, hardware interfaces, test coverage, and validation requirements.',
      },
      {
        question: 'How do you handle embedded security and field updates?',
        answer:
          'We design for secure boot, encrypted storage and transport, signed firmware and OTA updates, controlled recovery paths, staged rollouts, and device access controls appropriate to the product. Update and recovery flows are designed to reduce the risk of devices becoming unavailable after a failed update. Security depends on the complete product, including its hardware, provisioning, backend, and update process, so it is not presented as a blanket guarantee.',
      },
      {
        question: 'How do we start?',
        answer:
          'Start with a free scoping consultation. We review the device, MCU or SoC, hardware status, resource constraints, connectivity, production volume, testing needs, operating environment, and release requirements, then translate them into an embedded scope and estimate. For teams evaluating an embedded software development company in Dallas, the consultation provides a clear view of the firmware, integration, validation, and production-readiness work required.',
      },
    ],
    houston: [
      ...common,
      {
        question: 'What connectivity and industrial protocols do you support?',
        answer:
          'We support BLE, Wi-Fi, cellular, LoRa, Thread, MQTT, CAN, Modbus, and related serial and device-to-cloud integrations. Connectivity is designed and tested around field conditions such as weak coverage, intermittent networks, power cycles, retries, local buffering, and remote updates.',
      },
      {
        question: 'Do you handle safety and certification requirements?',
        answer:
          'We can structure firmware development to support certification paths such as IEC 61508, ISO 26262, DO-178C, and IEC 62304. That includes documentation, traceability, testing, and development controls appropriate to the project. For Houston industrial and energy equipment, IEC 61508 may shape the architecture and development process; for medical device programs, IEC 62304 may be relevant. Certification applies to the final product and process, so standards are treated as engineering requirements rather than certifications held by the software alone.',
      },
      {
        question: 'Can you perform board bring-up or port legacy firmware?',
        answer:
          'Yes. We handle board bring-up for new hardware, port firmware between MCUs or RTOS platforms, and modernize legacy codebases. The migration scope includes dependencies, hardware interfaces, test coverage, and validation requirements.',
      },
      {
        question: 'How do you handle embedded security and field updates?',
        answer:
          'We design for secure boot, encrypted storage and transport, signed firmware and OTA updates, controlled recovery paths, and device access controls appropriate to the product. For remote field deployments managed by Houston teams, update and recovery flows are designed to reduce the risk of devices becoming unavailable after a failed update. Security depends on the complete product, including its hardware, provisioning, backend, and update process, so it is not presented as a blanket guarantee.',
      },
      {
        question: 'How do we start?',
        answer:
          'Start with a free scoping consultation. We review the device, MCU or SoC, hardware status, resource constraints, connectivity, testing needs, operating environment, and release requirements, then translate them into an embedded scope and estimate. For teams evaluating an embedded software development company in Houston, the consultation helps determine the required firmware, integration, testing, and release work.',
      },
    ],
    'new-york': [
      ...common,
      {
        question: 'What connectivity do you support?',
        answer:
          'We support BLE, Wi-Fi, cellular, LoRa, Thread, MQTT, and related device-to-cloud integrations. Connectivity is designed and tested around real operating conditions such as weak signals, intermittent networks, power cycles, retries, and field updates.',
      },
      {
        question: 'Do you handle safety and certification requirements?',
        answer:
          'We can structure firmware development to support certification paths such as IEC 61508, ISO 26262, DO-178C, and IEC 62304. That includes documentation, traceability, testing, and development controls appropriate to the project. For New York medtech programs, IEC 62304 may shape the architecture and development process. Certification applies to the final product and process, so standards are treated as engineering requirements rather than certifications held by the software alone.',
      },
      {
        question: 'Can you perform board bring-up or port legacy firmware?',
        answer:
          'Yes. We handle board bring-up for new hardware, port firmware between MCUs or RTOS platforms, and modernize legacy codebases. The migration scope includes dependencies, hardware interfaces, test coverage, and validation requirements.',
      },
      {
        question: 'How do you handle embedded security?',
        answer:
          'We design for secure boot, encrypted storage and transport, signed firmware and OTA updates, controlled recovery paths, and appropriately controlled device access. For payment terminals, kiosks, and other fintech hardware, secure boot and key handling may be core architecture requirements. Security depends on the complete product, including its hardware, provisioning, backend, and update process, so it is not presented as a blanket guarantee.',
      },
      {
        question: 'How do we start?',
        answer:
          'Start with a free scoping consultation. We review the device, MCU or SoC, hardware status, resource constraints, connectivity, testing needs, and release requirements, then translate them into an embedded scope and estimate. For teams evaluating an embedded software development company in New York, the consultation helps determine the required firmware, integration, testing, and release work.',
      },
    ],
  }

  return citySpecific[citySlug]
}

function cityConfig(citySlug: string, cityName: string): EmbeddedSoftwareDevelopmentPageConfig {
  const content = cityContent[citySlug as keyof typeof cityContent]

  return {
    hero: {
      breadcrumbLabel: `Embedded Software Development - ${cityName}`,
      badge: `Embedded Software Development - ${cityName}`,
      heading: `Embedded Software Development Company for Firmware & IoT Systems in ${cityName}`,
      description: content.description,
      bullets: content.bullets,
      ctaLabel: 'Talk to Us About Your Device',
      ctaMicrocopy: 'Embedded engineers - Hardware-tested - Free scoping consultation',
      trustStats: cityTrustStats,
    },
    trustLine:
      'Embedded software only matters if it runs reliably on real hardware. So we build for constraints and test on the device first.',
    painPoints: {
      title: 'When Firmware Is the Hard Part',
      description: content.painDescription,
      items: content.painItems,
      footer: content.painFooter,
    },
    services: {
      title: `Our Embedded Technology Services in ${cityName}`,
      description: `Beyond embedded software - the IoT, cloud, data, security, and product engineering services that help ${cityName} connected systems work reliably.`,
      items: cityServices(citySlug),
    },
    differentiators: {
      title: 'Why Teams Choose Syntecho for Embedded Systems',
      items: content.differentiators,
    },
    process: {
      title: 'How We Work',
      steps: content.process,
    },
    techStack: commonTechStack,
    caseStudy: {
      title: `Review Firmware, Device Integration, and Connected Product Delivery Work for ${cityName}`,
      description:
        'See how Syntecho supports embedded teams with firmware, hardware integration, connectivity, and production-ready device software.',
      href: '/work',
      ctaLabel: 'View Case Studies',
    },
    faq: {
      title: `Questions About Embedded Software Development in ${cityName}`,
      items: cityFaqs(citySlug),
    },
    finalCta: {
      title: content.finalTitle,
      description: content.finalDescription,
      ctaLabel: 'Talk to Us About Your Device',
    },
  }
}

export const embeddedCityPages: Record<string, EmbeddedSoftwareDevelopmentPageConfig> = {
  chicago: cityConfig('chicago', 'Chicago'),
  cleveland: cityConfig('cleveland', 'Cleveland'),
  dallas: cityConfig('dallas', 'Dallas'),
  houston: cityConfig('houston', 'Houston'),
  'new-york': cityConfig('new-york', 'New York'),
}
