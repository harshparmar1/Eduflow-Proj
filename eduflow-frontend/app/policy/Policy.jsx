import React from "react";
import { styles } from "../styles/styles";

const Policy = () => {
  return (
    <div>
      <div className="w-[95%] 800px:w-[92%] m-auto py-2 text-black dark:text-white px-3">
        <h1 className={`${styles.title} !text-start pt-2`}>
          EduFlow - Terms & Policies
        </h1>

        <ul style={{ listStyle: "unset", marginLeft: "15px" }}>
          <p className="py-2 ml-[-15px] text-[16px] font-Poppins leading-8 whitespace-pre-line">
            Welcome to our EduFlow (LMS). By accessing and using this platform,
            you agree to comply with the following policies and terms of
            service. Please read them carefully.
          </p>

          <h2 className="text-lg font-semibold mt-4">
            1. User Responsibilities
          </h2>
          <p className="py-2">
            - Users must provide accurate registration details and keep their
            account credentials secure. - Any unauthorized sharing of accounts
            is strictly prohibited. - Users should engage in respectful
            communication within discussion forums, comments, and chat features.
          </p>

          <h2 className="text-lg font-semibold mt-4">
            2. Course Access & Usage
          </h2>
          <p className="py-2">
            - Courses are intended for personal learning purposes only.
            Redistribution or reselling of content is prohibited. - Users may
            access courses based on their purchased plans or enrollment
            eligibility. - The platform reserves the right to modify course
            content at any time.
          </p>

          <h2 className="text-lg font-semibold mt-4">
            3. Payment & Refund Policy
          </h2>
          <p className="py-2">
            - Payments for courses, subscriptions, or certifications are
            non-refundable unless explicitly stated. - Refunds (if applicable)
            will be processed based on the terms mentioned at the time of
            purchase. - Users are responsible for ensuring payment methods are
            valid and up to date.
          </p>

          <h2 className="text-lg font-semibold mt-4">
            4. Copyright & Intellectual Property
          </h2>
          <p className="py-2">
            - All course materials, videos, and resources are copyrighted and
            owned by the LMS provider or instructors. - Users may not
            distribute, reproduce, or share any LMS content without explicit
            permission.
          </p>

          <h2 className="text-lg font-semibold mt-4">5. Code of Conduct</h2>
          <p className="py-2">
            - Harassment, discrimination, or any form of misconduct towards
            instructors or learners is strictly prohibited. - Any attempt to
            manipulate course ratings, reviews, or exams will result in account
            suspension.
          </p>

          <h2 className="text-lg font-semibold mt-4">
            6. Data Privacy & Security
          </h2>
          <p className="py-2">
            - We collect and process personal information as outlined in our
            Privacy Policy. - Users' data is secured with encryption, and we do
            not sell or share personal information with third parties. - Users
            have the right to request deletion of their data upon account
            closure.
          </p>

          <h2 className="text-lg font-semibold mt-4">7. Account Termination</h2>
          <p className="py-2">
            - The LMS reserves the right to terminate user accounts that violate
            platform policies. - Users may request voluntary account deletion by
            contacting customer support.
          </p>

          <h2 className="text-lg font-semibold mt-4">
            8. Updates & Modifications
          </h2>
          <p className="py-2">
            - These policies may be updated periodically. Users will be notified
            of any significant changes. - Continued use of the platform after
            changes are made constitutes acceptance of the revised terms.
          </p>

          <br />
          <p className="py-2">
            By using this LMS, you acknowledge that you have read, understood,
            and agreed to these policies.
          </p>
        </ul>
      </div>
    </div>
  );
};

export default Policy;
