import { useNavigate } from 'react-router-dom';
import { ChevronLeft, MapPin, Phone, Mail } from 'lucide-react';
import './styles/PrivacyPolicy.css';

export default function PrivacyPolicy() {
  const navigate = useNavigate();

  return (
    <div className="privacy-page">
      {/* Nav Bar */}
      <div className="privacy-navbar">
        <button
          className="privacy-navbar__back"
          type="button"
          aria-label="Back"
          onClick={() => navigate(-1)}
        >
          <ChevronLeft size={24} />
        </button>
        <span className="privacy-navbar__title">Privacy Policy</span>
      </div>

      {/* Body */}
      <div className="privacy-body">
        <p className="privacy-updated">Last updated: February 28, 2026</p>

        {/* Intro */}
        <div className="privacy-section">
          <p className="privacy-section__text">
            This privacy policy sets out how Qulture uses and protects any
            information that you give when you contact us or use this website
            and app.
          </p>
          <p className="privacy-section__text">
            Qulture is committed to ensuring that your privacy is protected.
            Should we ask you to provide certain information by which you can be
            identified when contacting us or using this website, then you can be
            assured that it will only be used in accordance with this privacy
            statement.
          </p>
        </div>

        <div className="privacy-divider" />

        {/* Information We Collect */}
        <div className="privacy-section">
          <h2 className="privacy-section__title">
            What Information Do We Collect?
          </h2>
          <p className="privacy-section__text">
            When ordering or registering on our site, as appropriate, you may be
            asked to enter the following:
          </p>
          <ul className="privacy-list">
            <li className="privacy-list__item">Name</li>
            <li className="privacy-list__item">Email address</li>
            <li className="privacy-list__item">Mailing address</li>
            <li className="privacy-list__item">Phone number</li>
            <li className="privacy-list__item">
              Other information relating to personal details
            </li>
          </ul>
        </div>

        {/* When Do We Collect */}
        <div className="privacy-section">
          <h2 className="privacy-section__title">
            When Do We Collect Information?
          </h2>
          <p className="privacy-section__text">
            We collect information from you when you fill out a form, use Live
            Chat, place an order, or enter information on our site.
          </p>
        </div>

        <div className="privacy-divider" />

        {/* How We Use Your Information */}
        <div className="privacy-section">
          <h2 className="privacy-section__title">
            How Do We Use Your Information?
          </h2>
          <p className="privacy-section__text">
            We may use the information we collect from you when you register,
            make a purchase, sign up for our newsletter, respond to a survey or
            marketing communication, surf the website, or use certain other site
            features in the following ways:
          </p>
          <ul className="privacy-list">
            <li className="privacy-list__item">
              To personalize your experience and to allow us to deliver the type
              of content and product offerings in which you are most interested.
            </li>
            <li className="privacy-list__item">
              To improve our website in order to better serve you.
            </li>
            <li className="privacy-list__item">
              To allow us to better service you in responding to your customer
              service requests.
            </li>
            <li className="privacy-list__item">
              To administer a contest, promotion, survey or other site feature.
            </li>
            <li className="privacy-list__item">
              To send periodic emails regarding your order or other products and
              services.
            </li>
            <li className="privacy-list__item">
              To follow up with you after correspondence (live chat, email or
              phone inquiries).
            </li>
          </ul>
          <p className="privacy-section__text">
            We may periodically send promotional emails about special offers or
            other information which we think you may find interesting using the
            email address which you have provided, but never more than 1 time
            per month.
          </p>
        </div>

        <div className="privacy-divider" />

        {/* How We Protect */}
        <div className="privacy-section">
          <h2 className="privacy-section__title">
            How Do We Protect Visitor Information?
          </h2>
          <p className="privacy-section__text">
            Qulture is committed to ensuring that your information is secure. In
            order to prevent unauthorised access or disclosure we have put in
            place suitable physical, electronic and managerial procedures to
            safeguard and secure the information we collect online.
          </p>
          <p className="privacy-section__text">
            We use regular Malware Scanning to help maintain the security of our
            systems and your data.
          </p>
        </div>

        {/* Cookies */}
        <div className="privacy-section">
          <h2 className="privacy-section__title">Do We Use Cookies?</h2>
          <p className="privacy-section__text">
            Yes. Cookies are small files that a site or its service provider
            transfers to your computer&apos;s hard drive through your Web browser (if
            you allow) that enables the site&apos;s or service provider&apos;s systems to
            recognize your browser and capture and remember certain information.
          </p>
          <p className="privacy-section__text">We use cookies to:</p>
          <ul className="privacy-list">
            <li className="privacy-list__item">
              Help remember and process the items in the shopping cart.
            </li>
            <li className="privacy-list__item">
              Understand and save user&apos;s preferences for future visits.
            </li>
            <li className="privacy-list__item">
              Keep track of advertisements.
            </li>
            <li className="privacy-list__item">
              Compile aggregate data about site traffic and site interactions in
              order to offer better site experiences and tools in the future.
            </li>
          </ul>
          <p className="privacy-section__text">
            You can choose to have your computer warn you each time a cookie is
            being sent, or you can choose to turn off all cookies through your
            browser settings. If you disable cookies, some features will be
            disabled and some of our services will not function properly, such as
            personalized user experience; however you can still place orders.
          </p>
        </div>

        <div className="privacy-divider" />

        {/* Third-Party Disclosure */}
        <div className="privacy-section">
          <h2 className="privacy-section__title">Third-Party Disclosure</h2>
          <p className="privacy-section__text">
            We do not sell, trade, or otherwise transfer to outside parties your
            personally identifiable information unless we provide users with
            advance notice. This does not include website hosting partners and
            other parties who assist us in operating our website, conducting our
            business, or serving our users, so long as those parties agree to
            keep this information confidential.
          </p>
          <p className="privacy-section__text">
            We may also release information when its release is appropriate to
            comply with the law, enforce our site policies, or protect ours or
            others&apos; rights, property or safety.
          </p>
          <p className="privacy-section__text">
            However, non-personally identifiable visitor information may be
            provided to other parties for marketing, advertising, or other uses.
          </p>
        </div>

        {/* Third-Party Links */}
        <div className="privacy-section">
          <h2 className="privacy-section__title">Third-Party Links</h2>
          <p className="privacy-section__text">
            Occasionally, at our discretion, we may include or offer third-party
            products or services on our website. These third-party sites have
            separate and independent privacy policies. We therefore have no
            responsibility or liability for the content and activities of these
            linked sites. Nonetheless, we seek to protect the integrity of our
            site and welcome any feedback about these sites.
          </p>
        </div>

        <div className="privacy-divider" />

        {/* Google */}
        <div className="privacy-section">
          <h2 className="privacy-section__title">Google</h2>
          <p className="privacy-section__text">
            We use Google AdSense Advertising on our website. Google, as a
            third-party vendor, uses cookies to serve ads on our site. Google&apos;s
            use of the DART cookie enables it to serve ads to our users based on
            previous visits to our site and other sites on the Internet. Users
            may opt-out of the use of the DART cookie by visiting the Google Ad
            and Content Network privacy policy.
          </p>
          <p className="privacy-section__text">
            We have implemented the following:
          </p>
          <ul className="privacy-list">
            <li className="privacy-list__item">
              Remarketing with Google AdSense
            </li>
            <li className="privacy-list__item">
              Google Display Network Impression Reporting
            </li>
            <li className="privacy-list__item">
              Demographics and Interests Reporting
            </li>
            <li className="privacy-list__item">
              DoubleClick Platform Integration
            </li>
          </ul>
          <p className="privacy-section__text">
            Users can set preferences for how Google advertises to you using the
            Google Ad Settings page. Alternatively, you can opt out by visiting
            the Network Advertising Initiative opt out page or permanently using
            the Google Analytics Opt Out Browser add on.
          </p>
        </div>

        <div className="privacy-divider" />

        {/* COPPA */}
        <div className="privacy-section">
          <h2 className="privacy-section__title">
            COPPA (Children Online Privacy Protection Act)
          </h2>
          <p className="privacy-section__text">
            When it comes to the collection of personal information from
            children under 13, the Children&apos;s Online Privacy Protection Act
            (COPPA) puts parents in control. The Federal Trade Commission, the
            nation&apos;s consumer protection agency, enforces the COPPA Rule, which
            spells out what operators of websites and online services must do to
            protect children&apos;s privacy and safety online.
          </p>
          <p className="privacy-section__text">
            We do not specifically market to children under 13.
          </p>
        </div>

        {/* Fair Information Practices */}
        <div className="privacy-section">
          <h2 className="privacy-section__title">Fair Information Practices</h2>
          <p className="privacy-section__text">
            In order to be in line with Fair Information Practices we will take
            the following responsive action, should a data breach occur:
          </p>
          <ul className="privacy-list">
            <li className="privacy-list__item">
              We will notify the users via in-site notification.
            </li>
          </ul>
          <p className="privacy-section__text">
            We also agree to the Individual Redress Principle, which requires
            that individuals have a right to pursue legally enforceable rights
            against data collectors and processors who fail to adhere to the
            law. This principle requires not only that individuals have
            enforceable rights against data users, but also that individuals
            have recourse to courts or government agencies to investigate and/or
            prosecute non-compliance by data processors.
          </p>
        </div>

        <div className="privacy-divider" />

        {/* CAN-SPAM */}
        <div className="privacy-section">
          <h2 className="privacy-section__title">CAN-SPAM Act</h2>
          <p className="privacy-section__text">
            The CAN-SPAM Act is a law that sets the rules for commercial email,
            establishes requirements for commercial messages, gives recipients
            the right to have emails stopped from being sent to them, and spells
            out tough penalties for violations.
          </p>
          <p className="privacy-section__text">
            We collect your email address in order to send information, respond
            to inquiries, and/or other requests or questions.
          </p>
          <p className="privacy-section__text">
            To be in accordance with CAN-SPAM we agree to the following:
          </p>
          <ul className="privacy-list">
            <li className="privacy-list__item">
              NOT use false or misleading subjects or email addresses.
            </li>
            <li className="privacy-list__item">
              Identify the message as an advertisement in some reasonable way.
            </li>
            <li className="privacy-list__item">
              Include the physical address of our business or site headquarters.
            </li>
            <li className="privacy-list__item">
              Monitor third-party email marketing services for compliance, if
              one is used.
            </li>
            <li className="privacy-list__item">
              Honor opt-out/unsubscribe requests quickly.
            </li>
            <li className="privacy-list__item">
              Allow users to unsubscribe by using the link at the bottom of each
              email.
            </li>
          </ul>
          <p className="privacy-section__text">
            If at any time you would like to unsubscribe from receiving future
            emails, you can email us at{' '}
            <a
              className="privacy-contact-card__link"
              href="mailto:Qulturepattaya@gmail.com"
            >
              Qulturepattaya@gmail.com
            </a>{' '}
            and we will promptly remove you from ALL correspondence.
          </p>
        </div>

        <div className="privacy-divider" />

        {/* Contact Us */}
        <div className="privacy-section">
          <h2 className="privacy-section__title">Contacting Us</h2>
          <p className="privacy-section__text">
            If there are any questions regarding this privacy policy you may
            contact us using the information below.
          </p>

          <div className="privacy-contact-card">
            <h3 className="privacy-contact-card__title">Qulture Locations</h3>

            <div className="privacy-contact-card__row">
              <MapPin size={16} className="privacy-contact-card__icon" />
              <span className="privacy-contact-card__text">
                Qulture Lounge &amp; Cafe – 29/1130 M.12 Nongprue Bang Lamung,
                Chonburi 20150
              </span>
            </div>

            <div className="privacy-contact-card__row">
              <MapPin size={16} className="privacy-contact-card__icon" />
              <span className="privacy-contact-card__text">
                Qulture Lounge &amp; Bar – 29/1108 M.12 Nongprue, Bang Lamung,
                Chonburi 20150
              </span>
            </div>

            <div className="privacy-contact-card__row">
              <Phone size={16} className="privacy-contact-card__icon" />
              <a
                className="privacy-contact-card__link"
                href="tel:0942909196"
              >
                094-290-9196
              </a>
            </div>

            <div className="privacy-contact-card__row">
              <Mail size={16} className="privacy-contact-card__icon" />
              <a
                className="privacy-contact-card__link"
                href="mailto:Qulturepattaya@gmail.com"
              >
                Qulturepattaya@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
