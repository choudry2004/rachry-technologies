import { company } from '../company.js';

export const copy = {
  legal: 'Legal',
  privacyPolicy: 'Privacy Policy',
  lastUpdated9December2026: 'Last updated: 9 December 2026',
  cin: ' | CIN: ',
  registeredOffice: 'Registered office: ',
  onThisPage: 'On this page',
  introduction: 'Introduction',
  informationWeCollect: 'Information We Collect',
  howWeUseYourInformation: 'How We Use Your Information',
  informationProtection: 'Information Protection',
  dataRetention: 'Data Retention',
  thirdPartyServices: 'Third-Party Services',
  cookies: 'Cookies',
  childrenSPrivacy: "Children's Privacy",
  yourRightsAndChoices: 'Your Rights and Choices',
  governingLaw: 'Governing Law',
  changesToThisPolicy: 'Changes to This Policy',
  contactUs: 'Contact Us',
  item1Introduction: '1. Introduction',
  weUsOurRespectsYourPrivacyAnd:
    ' ("we", "us", "our") respects your privacy and is committed to protecting the information you share with us. This Privacy Policy explains how we collect, use, disclose, and protect information when you use our website and services. By using our website, you agree to the practices described in this policy.',
  item2InformationWeCollect: '2. Information We Collect',
  weMayCollectInformationThatYouVoluntarily:
    'We may collect information that you voluntarily provide when you contact us, request a service, submit an enquiry, or apply for an internship. This may include your name, email address, phone number, company details, resume/CV, educational details, and other information you choose to provide. We may also automatically collect limited technical information such as IP address, browser type, device information, and pages visited, through cookies and similar technologies.',
  item3HowWeUseYourInformation: '3. How We Use Your Information',
  weMayUseTheInformationWeCollect:
    'We may use the information we collect to respond to enquiries, provide and improve our services, communicate with you about projects or opportunities, process internship applications, send updates relevant to your request, maintain the security and functionality of our website, and comply with applicable legal obligations.',
  item4InformationProtection: '4. Information Protection',
  weTakeReasonableTechnicalAndOrganizationalMeasures:
    'We take reasonable technical and organizational measures to protect information against unauthorized access, misuse, loss, or disclosure. However, no internet-based service can guarantee complete security, and we cannot guarantee the absolute security of information transmitted to us.',
  item5DataRetention: '5. Data Retention',
  weRetainPersonalInformationOnlyForAs:
    'We retain personal information only for as long as necessary to fulfil the purposes described in this policy, unless a longer retention period is required or permitted by law. Internship and enquiry-related information is generally retained for a reasonable period after the interaction ends, after which it is securely deleted or anonymized.',
  item6ThirdPartyServices: '6. Third-Party Services',
  ourWebsiteMayUseThirdPartyServices:
    'Our website may use third-party services such as hosting, analytics, communication, or other technology providers. These services may process information according to their own privacy policies. We do not sell your personal information to third parties.',
  item7Cookies: '7. Cookies',
  ourWebsiteMayUseCookiesOrSimilar:
    'Our website may use cookies or similar technologies to improve website functionality, understand usage, and enhance the user experience. You can control or disable cookies through your browser settings, though some parts of the website may not function properly as a result.',
  item8ChildrenSPrivacy: "8. Children's Privacy",
  ourWebsiteAndServicesAreNotDirected:
    'Our website and services are not directed at children under the age of 18. Internship applicants who are minors must have consent from a parent or legal guardian before submitting personal information. We do not knowingly collect personal information from children without such consent, and will delete any such information if we become aware of it.',
  item9YourRightsAndChoices: '9. Your Rights and Choices',
  subjectToApplicableLawYouMayHave:
    'Subject to applicable law, you may have the right to access, correct, update, or request deletion of your personal information, and to object to or restrict certain processing. You may contact us using the details below to exercise these rights, and we will respond within a reasonable timeframe.',
  item10GoverningLaw: '10. Governing Law',
  thisPrivacyPolicyIsGovernedByAnd:
    'This Privacy Policy is governed by and construed in accordance with the laws of India, and any disputes relating to it will be subject to the exclusive jurisdiction of the courts located in Tamil Nadu, India.',
  item11ChangesToThisPolicy: '11. Changes to This Policy',
  weMayUpdateThisPrivacyPolicyFrom:
    'We may update this Privacy Policy from time to time. Any changes will be published on this page with an updated revision date. Continued use of the website after changes are posted constitutes acceptance of the revised policy.',
  item12ContactUs: '12. Contact Us',
  ifYouHaveAnyQuestionsRegardingThis:
    'If you have any questions regarding this Privacy Policy, or wish to exercise your rights over your personal information, please contact us through the contact details provided on our website.',
};

export const documentContent = {
  title: copy.privacyPolicy,
  updated: copy.lastUpdated9December2026,
  label: copy.legal,
  indexLabel: copy.onThisPage,
  index: [
    copy.introduction,
    copy.informationWeCollect,
    copy.howWeUseYourInformation,
    copy.informationProtection,
    copy.dataRetention,
    copy.thirdPartyServices,
    copy.cookies,
    copy.childrenSPrivacy,
    copy.yourRightsAndChoices,
    copy.governingLaw,
    copy.changesToThisPolicy,
    copy.contactUs,
  ],
  clauses: [
    {
      id: 'clause-1',
      heading: copy.item1Introduction,
      blocks: [{ text: company.legalName + copy.weUsOurRespectsYourPrivacyAnd }],
    },
    {
      id: 'clause-2',
      heading: copy.item2InformationWeCollect,
      blocks: [{ text: copy.weMayCollectInformationThatYouVoluntarily }],
    },
    {
      id: 'clause-3',
      heading: copy.item3HowWeUseYourInformation,
      blocks: [{ text: copy.weMayUseTheInformationWeCollect }],
    },
    {
      id: 'clause-4',
      heading: copy.item4InformationProtection,
      blocks: [{ text: copy.weTakeReasonableTechnicalAndOrganizationalMeasures }],
    },
    {
      id: 'clause-5',
      heading: copy.item5DataRetention,
      blocks: [{ text: copy.weRetainPersonalInformationOnlyForAs }],
    },
    {
      id: 'clause-6',
      heading: copy.item6ThirdPartyServices,
      blocks: [{ text: copy.ourWebsiteMayUseThirdPartyServices }],
    },
    {
      id: 'clause-7',
      heading: copy.item7Cookies,
      blocks: [{ text: copy.ourWebsiteMayUseCookiesOrSimilar }],
    },
    {
      id: 'clause-8',
      heading: copy.item8ChildrenSPrivacy,
      blocks: [{ text: copy.ourWebsiteAndServicesAreNotDirected }],
    },
    {
      id: 'clause-9',
      heading: copy.item9YourRightsAndChoices,
      blocks: [{ text: copy.subjectToApplicableLawYouMayHave }],
    },
    {
      id: 'clause-10',
      heading: copy.item10GoverningLaw,
      blocks: [{ text: copy.thisPrivacyPolicyIsGovernedByAnd }],
    },
    {
      id: 'clause-11',
      heading: copy.item11ChangesToThisPolicy,
      blocks: [{ text: copy.weMayUpdateThisPrivacyPolicyFrom }],
    },
    {
      id: 'clause-12',
      heading: copy.item12ContactUs,
      blocks: [{ text: copy.ifYouHaveAnyQuestionsRegardingThis }],
    },
  ],
};
