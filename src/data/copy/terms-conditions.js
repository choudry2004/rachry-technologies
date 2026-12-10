import { company } from '../company.js';

export const copy = {
  legal: 'Legal',
  termsConditions: 'Terms & Conditions',
  lastUpdated9December2026: 'Last updated: 9 December 2026',
  cin: ' | CIN: ',
  registeredOffice: 'Registered office: ',
  onThisPage: 'On this page',
  acceptanceOfTerms: 'Acceptance of Terms',
  ourServices: 'Our Services',
  websiteUse: 'Website Use',
  intellectualProperty: 'Intellectual Property',
  clientProjectsAndPayment: 'Client Projects and Payment',
  internshipPrograms: 'Internship Programs',
  thirdPartyLinks: 'Third-Party Links',
  disclaimer: 'Disclaimer',
  limitationOfLiability: 'Limitation of Liability',
  indemnification: 'Indemnification',
  termination: 'Termination',
  governingLawAndJurisdiction: 'Governing Law and Jurisdiction',
  severability: 'Severability',
  changesToTheseTerms: 'Changes to These Terms',
  contact: 'Contact',
  item1AcceptanceOfTerms: '1. Acceptance of Terms',
  byAccessingOrUsingThe: 'By accessing or using the ',
  websiteYouAgreeToTheseTermsConditions:
    ' website, you agree to these Terms & Conditions. If you do not agree with these terms, please do not use the website.',
  item2OurServices: '2. Our Services',
  providesSoftwareDevelopmentItSolutionsDigitalMarketing:
    ' provides software development, IT solutions, digital marketing, creative services, and student internship and hiring opportunities. Specific project requirements, deliverables, timelines, and pricing may be agreed upon separately with clients.',
  item3WebsiteUse: '3. Website Use',
  youAgreeToUseThisWebsiteOnly:
    'You agree to use this website only for lawful purposes. You must not attempt to interfere with the website, gain unauthorized access, introduce malicious code, or use the website in a way that may harm ',
  orOtherUsers: ' or other users.',
  item4IntellectualProperty: '4. Intellectual Property',
  unlessOtherwiseStatedTheContentBrandingGraphics:
    'Unless otherwise stated, the content, branding, graphics, text, design, and other materials available on this website belong to or are licensed to ',
  andMayNotBeReproducedOrDistributed:
    ' and may not be reproduced or distributed without appropriate permission.',
  item5ClientProjectsAndPayment: '5. Client Projects and Payment',
  projectSpecificTermsIncludingScopePricingPayment:
    'Project-specific terms, including scope, pricing, payment schedule, delivery, ownership, and support, will be defined through separate written agreements between ',
  andTheClientFeesArePayableAs:
    'and the client. Fees are payable as agreed in the applicable proposal or contract, and delayed payment may result in a pause of ongoing work.',
  item6InternshipPrograms: '6. Internship Programs',
  internshipOpportunitiesMayHaveSeparateEligibilityRequirements:
    'Internship opportunities may have separate eligibility requirements, duration, fees, deliverables, and participation terms. These details will be communicated as applicable to each program. Certificates, letters of recommendation, or stipends (where applicable) are subject to satisfactory completion of program requirements.',
  item7ThirdPartyLinks: '7. Third-Party Links',
  ourWebsiteMayContainLinksToThird:
    'Our website may contain links to third-party websites or services. We are not responsible for the content, availability, security, or policies of external websites.',
  item8Disclaimer: '8. Disclaimer',
  weMakeReasonableEffortsToKeepThe:
    'We make reasonable efforts to keep the information on this website accurate and up to date. However, we do not guarantee that all website content will always be complete, accurate, or available without interruption, and the website is provided on an "as is" and "as available" basis.',
  item9LimitationOfLiability: '9. Limitation of Liability',
  toTheMaximumExtentPermittedByLaw: 'To the maximum extent permitted by law, ',
  shallNotBeLiableForAnyIndirect:
    'shall not be liable for any indirect, incidental, special, or consequential damages arising out of or in connection with your use of the website or services. Our total liability for any claim arising from a client engagement shall not exceed the amount actually paid by the client for the specific service giving rise to the claim.',
  item10Indemnification: '10. Indemnification',
  youAgreeToIndemnifyAndHold: 'You agree to indemnify and hold ',
  harmlessFromAnyClaimsDamagesLiabilitiesOr:
    ' harmless from any claims, damages, liabilities, or expenses arising from your misuse of the website, violation of these terms, or violation of any rights of a third party.',
  item11Termination: '11. Termination',
  weReserveTheRightToSuspendOr:
    'We reserve the right to suspend or terminate your access to the website or services, without notice, if we reasonably believe you have violated these Terms & Conditions or used the website in a harmful or unlawful manner.',
  item12GoverningLawAndJurisdiction: '12. Governing Law and Jurisdiction',
  theseTermsConditionsAreGovernedByAnd:
    'These Terms & Conditions are governed by and construed in accordance with the laws of India. Any disputes arising out of or relating to these terms shall be subject to the exclusive jurisdiction of the courts located in Tamil Nadu, India.',
  item13Severability: '13. Severability',
  ifAnyProvisionOfTheseTermsConditions:
    'If any provision of these Terms & Conditions is found to be invalid or unenforceable, the remaining provisions will continue in full force and effect.',
  item14ChangesToTheseTerms: '14. Changes to These Terms',
  weMayModifyTheseTermsConditionsWhen:
    'We may modify these Terms & Conditions when necessary. Updated terms will be published on this page with a revised date, and continued use of the website after changes are posted constitutes acceptance of the revised terms.',
  item15Contact: '15. Contact',
  ifYouHaveQuestionsAboutTheseTerms:
    'If you have questions about these Terms & Conditions, please contact ',
  throughTheContactDetailsProvidedOnOur: ' through the contact details provided on our website.',
};

export const documentContent = {
  title: copy.termsConditions,
  updated: copy.lastUpdated9December2026,
  label: copy.legal,
  indexLabel: copy.onThisPage,
  index: [
    copy.acceptanceOfTerms,
    copy.ourServices,
    copy.websiteUse,
    copy.intellectualProperty,
    copy.clientProjectsAndPayment,
    copy.internshipPrograms,
    copy.thirdPartyLinks,
    copy.disclaimer,
    copy.limitationOfLiability,
    copy.indemnification,
    copy.termination,
    copy.governingLawAndJurisdiction,
    copy.severability,
    copy.changesToTheseTerms,
    copy.contact,
  ],
  clauses: [
    {
      id: 'clause-1',
      heading: copy.item1AcceptanceOfTerms,
      blocks: [
        {
          text:
            copy.byAccessingOrUsingThe +
            company.legalName +
            copy.websiteYouAgreeToTheseTermsConditions,
        },
      ],
    },
    {
      id: 'clause-2',
      heading: copy.item2OurServices,
      blocks: [
        { text: company.legalName + copy.providesSoftwareDevelopmentItSolutionsDigitalMarketing },
      ],
    },
    {
      id: 'clause-3',
      heading: copy.item3WebsiteUse,
      blocks: [{ text: copy.youAgreeToUseThisWebsiteOnly + company.legalName + copy.orOtherUsers }],
    },
    {
      id: 'clause-4',
      heading: copy.item4IntellectualProperty,
      blocks: [
        {
          text:
            copy.unlessOtherwiseStatedTheContentBrandingGraphics +
            company.legalName +
            copy.andMayNotBeReproducedOrDistributed,
        },
      ],
    },
    {
      id: 'clause-5',
      heading: copy.item5ClientProjectsAndPayment,
      blocks: [
        {
          text:
            copy.projectSpecificTermsIncludingScopePricingPayment +
            company.legalName +
            copy.andTheClientFeesArePayableAs,
        },
      ],
    },
    {
      id: 'clause-6',
      heading: copy.item6InternshipPrograms,
      blocks: [{ text: copy.internshipOpportunitiesMayHaveSeparateEligibilityRequirements }],
    },
    {
      id: 'clause-7',
      heading: copy.item7ThirdPartyLinks,
      blocks: [{ text: copy.ourWebsiteMayContainLinksToThird }],
    },
    {
      id: 'clause-8',
      heading: copy.item8Disclaimer,
      blocks: [{ text: copy.weMakeReasonableEffortsToKeepThe }],
    },
    {
      id: 'clause-9',
      heading: copy.item9LimitationOfLiability,
      blocks: [
        {
          text:
            copy.toTheMaximumExtentPermittedByLaw +
            company.legalName +
            copy.shallNotBeLiableForAnyIndirect,
        },
      ],
    },
    {
      id: 'clause-10',
      heading: copy.item10Indemnification,
      blocks: [
        {
          text:
            copy.youAgreeToIndemnifyAndHold +
            company.legalName +
            copy.harmlessFromAnyClaimsDamagesLiabilitiesOr,
        },
      ],
    },
    {
      id: 'clause-11',
      heading: copy.item11Termination,
      blocks: [{ text: copy.weReserveTheRightToSuspendOr }],
    },
    {
      id: 'clause-12',
      heading: copy.item12GoverningLawAndJurisdiction,
      blocks: [{ text: copy.theseTermsConditionsAreGovernedByAnd }],
    },
    {
      id: 'clause-13',
      heading: copy.item13Severability,
      blocks: [{ text: copy.ifAnyProvisionOfTheseTermsConditions }],
    },
    {
      id: 'clause-14',
      heading: copy.item14ChangesToTheseTerms,
      blocks: [{ text: copy.weMayModifyTheseTermsConditionsWhen }],
    },
    {
      id: 'clause-15',
      heading: copy.item15Contact,
      blocks: [
        {
          text:
            copy.ifYouHaveQuestionsAboutTheseTerms +
            company.legalName +
            copy.throughTheContactDetailsProvidedOnOur,
        },
      ],
    },
  ],
};
