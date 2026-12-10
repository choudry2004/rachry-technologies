import { ContactForm } from '@/components/forms/ContactForm.jsx';
import { Icon as UiIcon, Section as UiSection } from '@/components/ui';
import { CONTACT_DETAILS } from '@/data/copy/contact.js';
import { copy } from '@/data/copy/contact.js';
export default function ContactEnquiry() {
  return (
    <UiSection className="editorial-section relative overflow-hidden bg-paper pb-16 pt-4 sm:pb-24 sm:pt-6 lg:pb-32 lg:pt-8">
      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-6xl gap-6 sm:gap-10 lg:grid-cols-[1.1fr_1fr]">
          <ContactForm />
          <div className="flex flex-col gap-4">
            {CONTACT_DETAILS.map((item) => {
              const Icon = item.icon;
              const content = (
                <div className="flex items-start gap-3 sm:gap-4 rounded-lg border border-line bg-canvas p-4 sm:p-5 lg:p-6 transition-all duration-300 hover:border-line hover:bg-canvas">
                  <div className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl bg-tint">
                    <UiIcon symbol={Icon} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="type-eyebrow uppercase tracking-wider text-muted">{item.label}</p>
                    <p className="type-label mt-1 break-words text-ink">{item.value}</p>
                  </div>
                </div>
              );

              return item.href ? (
                <a key={item.label} href={item.href}>
                  {content}
                </a>
              ) : (
                <div key={item.label}>{content}</div>
              );
            })}

            <p className="type-small text-muted">
              {copy.pleaseAvoidSharingPasswordsOrSensitivePersonal}
              <a href="/privacy-policy" className="underline">
                {copy.readOurPrivacyPolicy}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </UiSection>
  );
}
