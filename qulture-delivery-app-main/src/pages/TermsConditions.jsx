import { useNavigate } from 'react-router-dom';
import { ChevronLeft, MapPin, Phone, Mail } from 'lucide-react';
import './styles/TermsConditions.css';

export default function TermsConditions() {
  const navigate = useNavigate();

  return (
    <div className="terms-page">
      {/* Nav Bar */}
      <div className="terms-navbar">
        <button
          className="terms-navbar__back"
          type="button"
          aria-label="Back"
          onClick={() => navigate(-1)}
        >
          <ChevronLeft size={24} />
        </button>
        <span className="terms-navbar__title">Terms &amp; Conditions</span>
      </div>

      {/* Body */}
      <div className="terms-body">
        <p className="terms-updated">Last updated: February 28, 2026</p>

        {/* Intro */}
        <div className="terms-section">
          <p className="terms-section__text">
            Welcome to Qulture. By accessing or using the Qulture website and
            mobile application (the &quot;Service&quot;), you agree to be bound by these
            Terms &amp; Conditions (&quot;Terms&quot;). Please read them carefully before
            using our Service.
          </p>
          <p className="terms-section__text">
            If you do not agree to these Terms, you may not access or use the
            Service.
          </p>
        </div>

        <div className="terms-divider" />

        {/* 1. Acceptance of Terms */}
        <div className="terms-section">
          <h2 className="terms-section__title">1. Acceptance of Terms</h2>
          <p className="terms-section__text">
            By creating an account, placing an order, or otherwise using the
            Service, you acknowledge that you have read, understood, and agree to
            be bound by these Terms. We reserve the right to modify these Terms
            at any time. Continued use of the Service after changes constitutes
            acceptance of the revised Terms.
          </p>
        </div>

        {/* 2. Service Description */}
        <div className="terms-section">
          <h2 className="terms-section__title">2. Service Description</h2>
          <p className="terms-section__text">
            Qulture provides an online food ordering and delivery platform
            operated by Qulture Lounge &amp; Cafe and Qulture Lounge &amp; Bar,
            located in Pattaya, Thailand. Through our Service, users can browse
            menus, place food and beverage orders, and arrange for delivery or
            pick-up.
          </p>
        </div>

        {/* 3. Account Registration */}
        <div className="terms-section">
          <h2 className="terms-section__title">
            3. Account Registration &amp; Responsibilities
          </h2>
          <p className="terms-section__text">
            To use certain features of the Service, you must create an account.
            You agree to:
          </p>
          <ul className="terms-list">
            <li className="terms-list__item">
              Provide accurate, current, and complete information during
              registration.
            </li>
            <li className="terms-list__item">
              Maintain the security of your password and account credentials.
            </li>
            <li className="terms-list__item">
              Notify us immediately of any unauthorized use of your account.
            </li>
            <li className="terms-list__item">
              Accept responsibility for all activities that occur under your
              account.
            </li>
          </ul>
          <p className="terms-section__text">
            You must be at least 13 years of age to create an account. If you
            are under 18, you must have parental or legal guardian consent.
          </p>
        </div>

        <div className="terms-divider" />

        {/* 4. Ordering & Payment */}
        <div className="terms-section">
          <h2 className="terms-section__title">4. Ordering &amp; Payment</h2>
          <p className="terms-section__text">
            All orders placed through the Service are subject to acceptance and
            availability. Prices displayed are in Thai Baht (THB) unless
            otherwise stated and may be subject to change without notice.
          </p>
          <ul className="terms-list">
            <li className="terms-list__item">
              By placing an order, you agree to pay the total amount including
              applicable taxes and delivery fees.
            </li>
            <li className="terms-list__item">
              We accept payment methods as displayed during checkout.
            </li>
            <li className="terms-list__item">
              We reserve the right to refuse or cancel any order for any reason,
              including pricing errors, suspected fraud, or product
              unavailability.
            </li>
          </ul>
        </div>

        {/* 5. Delivery Policy */}
        <div className="terms-section">
          <h2 className="terms-section__title">5. Delivery Policy</h2>
          <p className="terms-section__text">
            Delivery times provided are estimates only and may vary depending on
            location, order volume, traffic, and weather conditions. Qulture
            will make reasonable efforts to deliver your order within the
            estimated timeframe, but is not liable for delays beyond our control.
          </p>
          <p className="terms-section__text">
            Delivery is available within our designated service areas in the
            Pattaya region. A delivery fee may apply based on your location and
            order value.
          </p>
        </div>

        <div className="terms-divider" />

        {/* 6. Cancellations & Refunds */}
        <div className="terms-section">
          <h2 className="terms-section__title">
            6. Cancellations &amp; Refunds
          </h2>
          <p className="terms-section__text">
            You may cancel an order before it has been confirmed by the
            restaurant. Once preparation has begun, the order cannot be
            cancelled.
          </p>
          <ul className="terms-list">
            <li className="terms-list__item">
              Refunds for eligible cancellations will be processed to the
              original payment method within 5–10 business days.
            </li>
            <li className="terms-list__item">
              If you receive an incorrect or damaged order, please contact us
              within 24 hours for resolution.
            </li>
            <li className="terms-list__item">
              Qulture reserves the right to determine the appropriate remedy,
              including redelivery, credit, or refund.
            </li>
          </ul>
        </div>

        {/* 7. User Conduct */}
        <div className="terms-section">
          <h2 className="terms-section__title">7. User Conduct</h2>
          <p className="terms-section__text">
            By using our Service you agree not to:
          </p>
          <ul className="terms-list">
            <li className="terms-list__item">
              Use the Service for any unlawful purpose.
            </li>
            <li className="terms-list__item">
              Attempt to gain unauthorized access to any part of the Service.
            </li>
            <li className="terms-list__item">
              Interfere with or disrupt the integrity or performance of the
              Service.
            </li>
            <li className="terms-list__item">
              Submit false, misleading, or fraudulent information.
            </li>
            <li className="terms-list__item">
              Harass, abuse, or threaten our staff, delivery riders, or other
              users.
            </li>
          </ul>
          <p className="terms-section__text">
            Violation of these rules may result in account suspension or
            termination at our sole discretion.
          </p>
        </div>

        <div className="terms-divider" />

        {/* 8. Rewards Program */}
        <div className="terms-section">
          <h2 className="terms-section__title">8. Rewards Program</h2>
          <p className="terms-section__text">
            Qulture may offer a loyalty rewards program. Points earned are
            subject to program terms, which may be modified or discontinued at
            any time. Points have no cash value and cannot be transferred or
            sold.
          </p>
        </div>

        {/* 9. Intellectual Property */}
        <div className="terms-section">
          <h2 className="terms-section__title">9. Intellectual Property</h2>
          <p className="terms-section__text">
            All content on the Service — including text, images, logos,
            graphics, menu items, and software — is the property of Qulture or
            its content suppliers and is protected by applicable intellectual
            property laws. You may not reproduce, distribute, or create
            derivative works from our content without prior written consent.
          </p>
        </div>

        <div className="terms-divider" />

        {/* 10. Limitation of Liability */}
        <div className="terms-section">
          <h2 className="terms-section__title">
            10. Limitation of Liability
          </h2>
          <p className="terms-section__text">
            To the maximum extent permitted by law, Qulture shall not be liable
            for any indirect, incidental, special, consequential, or punitive
            damages arising from or related to your use of the Service.
          </p>
          <p className="terms-section__text">
            The Service is provided on an &quot;as is&quot; and &quot;as available&quot; basis.
            We make no warranties, express or implied, regarding the Service,
            including warranties of merchantability, fitness for a particular
            purpose, or non-infringement.
          </p>
        </div>

        {/* 11. Privacy */}
        <div className="terms-section">
          <h2 className="terms-section__title">11. Privacy</h2>
          <p className="terms-section__text">
            Your use of the Service is also governed by our Privacy Policy. By
            using the Service, you consent to the collection and use of your
            information as described therein.
          </p>
          <p className="terms-section__text">
            <button
              className="terms-nav-link"
              type="button"
              onClick={() => navigate('/privacy-policy')}
            >
              Read our Privacy Policy →
            </button>
          </p>
        </div>

        <div className="terms-divider" />

        {/* 12. Governing Law */}
        <div className="terms-section">
          <h2 className="terms-section__title">12. Governing Law</h2>
          <p className="terms-section__text">
            These Terms shall be governed by and construed in accordance with
            the laws of the Kingdom of Thailand. Any disputes arising under or
            in connection with these Terms shall be subject to the exclusive
            jurisdiction of the courts of Thailand.
          </p>
        </div>

        {/* 13. Changes to Terms */}
        <div className="terms-section">
          <h2 className="terms-section__title">13. Changes to Terms</h2>
          <p className="terms-section__text">
            We reserve the right to update or modify these Terms at any time.
            When we do, we will revise the &quot;Last updated&quot; date at the top of
            this page. We encourage you to review these Terms periodically.
          </p>
        </div>

        <div className="terms-divider" />

        {/* Contact Us */}
        <div className="terms-section">
          <h2 className="terms-section__title">Contact Us</h2>
          <p className="terms-section__text">
            If you have any questions about these Terms &amp; Conditions, please
            contact us.
          </p>

          <div className="terms-contact-card">
            <h3 className="terms-contact-card__title">Qulture Locations</h3>

            <div className="terms-contact-card__row">
              <MapPin size={16} className="terms-contact-card__icon" />
              <span className="terms-contact-card__text">
                Qulture Lounge &amp; Cafe – 29/1130 M.12 Nongprue Bang Lamung,
                Chonburi 20150
              </span>
            </div>

            <div className="terms-contact-card__row">
              <MapPin size={16} className="terms-contact-card__icon" />
              <span className="terms-contact-card__text">
                Qulture Lounge &amp; Bar – 29/1108 M.12 Nongprue, Bang Lamung,
                Chonburi 20150
              </span>
            </div>

            <div className="terms-contact-card__row">
              <Phone size={16} className="terms-contact-card__icon" />
              <a
                className="terms-contact-card__link"
                href="tel:0942909196"
              >
                094-290-9196
              </a>
            </div>

            <div className="terms-contact-card__row">
              <Mail size={16} className="terms-contact-card__icon" />
              <a
                className="terms-contact-card__link"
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
