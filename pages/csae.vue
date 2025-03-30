<template>
  <div class="csae-container">
    <PageTitleBack title="Child Safety Policy" />

    <div class="csae-content">
      <h1>Child Safety Policy</h1>

      <section class="policy-section">
        <h2>BuddSeek's Commitment to Child Safety</h2>
        <p>
          BuddSeek is committed to providing a safe environment for all users,
          with special attention to the protection of minors. This policy
          outlines our standards and practices for preventing child sexual
          exploitation and abuse (CSEA) and safeguarding children's rights
          within our platform.
        </p>
      </section>

      <section class="policy-section">
        <h2>1. Age Restrictions and Verification</h2>
        <ul>
          <li>
            BuddSeek is designed for and restricted to users who are 18 years of
            age or older.
          </li>
          <li>
            During registration, users must confirm they are at least 18 years
            old.
          </li>
          <li>
            We use email verification to help ensure the authenticity of user
            accounts.
          </li>
        </ul>
      </section>

      <section class="policy-section">
        <h2>2. Content and Behavior Policies</h2>
        <p>BuddSeek strictly prohibits any content or behavior that:</p>
        <ul>
          <li>Sexualizes minors in any way</li>
          <li>Depicts, promotes, or encourages child abuse</li>
          <li>Exploits or endangers children</li>
          <li>Solicits personal information from minors</li>
          <li>Attempts to groom or manipulate vulnerable individuals</li>
        </ul>

        <p>The following are explicitly forbidden on our platform:</p>
        <ul>
          <li>Child sexual abuse material (CSAM) in any form</li>
          <li>Content that objectifies or sexualizes minors</li>
          <li>Discussions promoting inappropriate relationships with minors</li>
          <li>Content that depicts minors in a harmful or dangerous context</li>
          <li>Attempts to contact minors through the platform</li>
        </ul>
      </section>

      <section class="policy-section">
        <h2>3. Reporting and Enforcement Mechanisms</h2>
        <p>Users can report concerning content or behavior through:</p>
        <ul>
          <li>In-app reporting features (using the feedback form below)</li>
          <li>Email contact at quantipositech@gmail.com</li>
          <li>User profile flagging system</li>
        </ul>

        <p>
          All reports concerning child safety are treated with the highest
          priority and investigated promptly.
        </p>

        <p>We maintain a zero-tolerance policy for CSEA violations:</p>
        <ul>
          <li>Immediate content removal</li>
          <li>Account suspension pending investigation</li>
          <li>Permanent banning of violators</li>
          <li>Reporting to appropriate authorities</li>
        </ul>
      </section>

      <section class="policy-section">
        <h2>4. Cooperation with Law Enforcement</h2>
        <p>
          BuddSeek will promptly report any suspected CSEA to the relevant law
          enforcement agencies, including:
        </p>
        <ul>
          <li>
            National Center for Missing & Exploited Children (NCMEC) in the
            United States
          </li>
          <li>Local law enforcement agencies as appropriate</li>
          <li>International agencies when applicable</li>
        </ul>

        <p>
          We will cooperate fully with law enforcement investigations,
          including:
        </p>
        <ul>
          <li>Preserving evidence</li>
          <li>
            Providing information in accordance with valid legal processes
          </li>
          <li>Supporting prosecution of offenders</li>
        </ul>
      </section>

      <section class="policy-section">
        <h2>5. Proactive Monitoring and Prevention</h2>
        <p>
          BuddSeek employs a combination of automated systems and human review
          to monitor for potential violations:
        </p>
        <ul>
          <li>Automated content scanning</li>
          <li>User behavior pattern analysis</li>
          <li>Review of flagged content</li>
          <li>Regular security audits</li>
        </ul>

        <p>Our technical safeguards include:</p>
        <ul>
          <li>Content filtering</li>
          <li>Text pattern recognition for concerning communications</li>
          <li>User verification procedures</li>
          <li>Activity monitoring for suspicious behavior</li>
        </ul>
      </section>

      <section class="policy-section">
        <h2>6. User Education and Awareness</h2>
        <p>We provide resources to users about:</p>
        <ul>
          <li>The importance of child safety online</li>
          <li>How to recognize concerning behavior</li>
          <li>How to report violations</li>
          <li>Online safety best practices</li>
        </ul>

        <p>
          Regular reminders and updates about our safety policies are
          communicated to all users.
        </p>
      </section>

      <section class="policy-section">
        <h2>7. Privacy Considerations</h2>
        <p>While maintaining strong child safety measures, we also:</p>
        <ul>
          <li>Respect user privacy</li>
          <li>Follow data protection laws and regulations</li>
          <li>Use the least intrusive means necessary to ensure safety</li>
          <li>Maintain transparency about our monitoring practices</li>
        </ul>
      </section>

      <section class="policy-section">
        <h2>8. Policy Review and Updates</h2>
        <p>
          This policy is reviewed regularly and updated as needed to reflect:
        </p>
        <ul>
          <li>Changes in applicable laws and regulations</li>
          <li>Emerging threats and risks</li>
          <li>Advances in safety technology</li>
          <li>Feedback from users and safety experts</li>
        </ul>

        <p>
          The most current version of this policy will always be available at
          this URL.
        </p>
      </section>

      <section class="policy-section">
        <h2>9. Reporting Child Safety Concerns</h2>
        <p>
          If you have concerns about content or behavior on BuddSeek that may
          involve child exploitation or abuse:
        </p>
        <ul>
          <li>Use the in-app reporting function (form below)</li>
          <li>Email us immediately at quantipositech@gmail.com</li>
          <li>
            Contact your local law enforcement if you believe a child is in
            immediate danger
          </li>
        </ul>

        <p>
          We treat all reports with the utmost seriousness and confidentiality.
        </p>
      </section>

      <section class="policy-section">
        <h2>10. Contact Information</h2>
        <p>For questions about this policy or to report concerns:</p>
        <ul>
          <li>Email: quantipositech@gmail.com</li>
        </ul>

        <p>
          For emergencies involving immediate danger to a child, please contact
          local law enforcement directly.
        </p>
      </section>

      <section class="policy-section last-updated">
        <p>Last Updated: March 9, 2025</p>
      </section>

      <!-- Feedback Form Section -->
      <section class="feedback-section policy-section">
        <h2>Submit Feedback or Report a Concern</h2>
        <p>
          Use this form to report any concerns related to child safety,
          inappropriate content, or to provide feedback on our safety measures.
        </p>

        <div v-if="feedbackSubmitted" class="feedback-success">
          <div class="success-icon">✓</div>
          <h3>Thank you for your feedback</h3>
          <p>
            Your report has been submitted and will be reviewed by our safety
            team promptly. If you reported an urgent safety concern, we'll
            prioritize its review.
          </p>
        </div>

        <form v-else class="feedback-form" @submit.prevent="submitFeedback">
          <div class="form-group">
            <label for="feedbackType">Type of Feedback:</label>
            <select id="feedbackType" v-model="feedback.type" required>
              <option value="">Please select a category</option>
              <option value="child_safety">Child Safety Concern</option>
              <option value="inappropriate_content">
                Inappropriate Content
              </option>
              <option value="policy_suggestion">Policy Suggestion</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div class="form-group">
            <label for="contentId"
              >Content ID or User ID (if applicable):</label
            >
            <input
              id="contentId"
              v-model="feedback.contentId"
              type="text"
              placeholder="e.g., post ID, user ID, or activity ID"
            />
          </div>

          <div class="form-group">
            <label for="description">Description of Concern:</label>
            <textarea
              id="description"
              v-model="feedback.description"
              rows="5"
              required
              placeholder="Please provide details about your concern or feedback."
            ></textarea>
          </div>

          <div class="form-group">
            <label for="contactEmail">Your Email (optional):</label>
            <input
              id="contactEmail"
              v-model="feedback.contactEmail"
              type="email"
              placeholder="We'll only use this to follow up on your report if necessary"
            />
          </div>

          <div class="form-group checkbox-group">
            <input id="urgent" v-model="feedback.urgent" type="checkbox" />
            <label for="urgent">This is an urgent safety concern</label>
          </div>

          <div class="form-actions">
            <button type="submit" class="submit-btn" :disabled="isSubmitting">
              {{ isSubmitting ? 'Submitting...' : 'Submit Report' }}
            </button>
          </div>
        </form>
      </section>
    </div>
  </div>
</template>

<script setup>
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

definePageMeta({
  layout: 'clean',
});

const { $firestore } = useNuxtApp();
const { user } = useAuth();
const { showToast } = useToast();

// Form data
const feedback = ref({
  type: '',
  contentId: '',
  description: '',
  contactEmail: '',
  urgent: false,
});

const isSubmitting = ref(false);
const feedbackSubmitted = ref(false);

// Submit feedback to Firestore
const submitFeedback = async () => {
  if (!feedback.value.description) return;

  isSubmitting.value = true;

  try {
    // Create feedback document
    const feedbackData = {
      type: feedback.value.type,
      contentId: feedback.value.contentId,
      description: feedback.value.description,
      contactEmail: feedback.value.contactEmail || null,
      urgent: feedback.value.urgent,
      status: 'new',
      createdAt: serverTimestamp(),
      userId: user.value?.uid || null,
      userEmail: user.value?.email || null,
      userName: user.value?.displayName || null,
      appVersion: '1.0.0', // Update with your app version
      deviceInfo: navigator.userAgent,
    };

    // Add to feedback collection
    await addDoc(collection($firestore, 'feedback'), feedbackData);

    // Show success message
    feedbackSubmitted.value = true;

    // Optional: Send notification for urgent reports
    if (feedback.value.urgent) {
      // This could trigger a cloud function to send immediate notification to your team
      showToast(
        'Urgent report submitted. Our team will review it right away.',
        'success'
      );
    }
  } catch (error) {
    messageLogger('Error submitting feedback:', error);
    showToast(
      'There was an error submitting your feedback. Please try again.',
      'error'
    );
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<style lang="scss" scoped>
.csae-container {
  margin: calc(70px + env(safe-area-inset-top)) 10px 10px 10px;
  padding-bottom: 10px;
}

.csae-content {
  background-color: var(--color-white);
  border-radius: 10px;
  border: 1px solid var(--color-gray-light);
  padding: 20px;

  h1 {
    font-size: 1.8rem;
    margin-bottom: 20px;
    color: var(--color-blue);
    text-align: center;
  }
}

.policy-section {
  margin-bottom: 30px;

  h2 {
    font-size: 1.2rem;
    color: var(--color-black);
    margin-bottom: 15px;
    border-bottom: 1px solid var(--color-gray-light);
    padding-bottom: 8px;
  }

  p {
    margin-bottom: 15px;
    line-height: 1.5;
  }

  ul {
    margin-bottom: 15px;
    padding-left: 20px;

    li {
      margin-bottom: 8px;
      line-height: 1.4;
    }
  }
}

.last-updated {
  font-style: italic;
  color: var(--color-gray);
  text-align: center;
  margin-top: 40px;
  margin-bottom: 0;

  p {
    margin-bottom: 0;
  }
}

.feedback-section {
  margin-top: 50px;
  padding-top: 20px;
  border-top: 3px solid var(--color-blue-light);
}

.feedback-form {
  background-color: var(--color-gray-light);
  padding: 20px;
  border-radius: 10px;
  margin-top: 20px;
}

.form-group {
  margin-bottom: 15px;

  label {
    display: block;
    margin-bottom: 8px;
    font-weight: 500;
  }

  input[type='text'],
  input[type='email'],
  select,
  textarea {
    width: 100%;
    padding: 10px;
    border: 1px solid var(--color-gray);
    border-radius: 8px;
    font-family: inherit;
    font-size: 14px;

    &:focus {
      outline: none;
      border-color: var(--color-blue);
      box-shadow: 0 0 0 2px var(--color-blue-light);
    }
  }

  textarea {
    resize: vertical;
    min-height: 100px;
  }
}

.checkbox-group {
  display: flex;
  align-items: center;
  gap: 10px;

  input[type='checkbox'] {
    width: 18px;
    height: 18px;
  }

  label {
    margin-bottom: 0;
  }
}

.form-actions {
  margin-top: 20px;

  .submit-btn {
    background-color: var(--color-blue);
    color: white;
    padding: 12px 24px;
    border: none;
    border-radius: 8px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s ease;

    &:disabled {
      opacity: 0.7;
      cursor: not-allowed;
    }
  }
}

.feedback-success {
  background-color: #edfff2;
  border: 1px solid #8be5a6;
  padding: 20px;
  border-radius: 10px;
  text-align: center;
  margin-top: 20px;

  .success-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 50px;
    height: 50px;
    background-color: #34c759;
    color: white;
    border-radius: 50%;
    font-size: 24px;
    margin: 0 auto 15px;
  }

  h3 {
    color: #34c759;
    margin-bottom: 10px;
  }

  p {
    color: var(--color-black);
    margin-bottom: 0;
  }
}
</style>
