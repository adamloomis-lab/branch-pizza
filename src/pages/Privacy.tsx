import LegalLayout from '../components/LegalLayout'
import { company } from '../data/site'

export default function Privacy() {
  return (
    <LegalLayout title="Privacy Policy" updated="December 2026">
      <p>
        This Privacy Policy explains how {company.name} (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or
        &ldquo;our&rdquo;) handles information collected through our website at branchpizza.com (the
        &ldquo;Site&rdquo;). We&rsquo;re a pizzeria, not a data company. We collect as little as possible and
        never sell your information.
      </p>

      <h2>Information We Collect</h2>
      <p>
        We only collect the information you choose to give us. If you use our contact form, we receive your
        name, email address, phone number if you add it, and your message. If you apply for a job, we receive
        what you put in the application, including your resume if you attach one. Our hosting provider may
        also log standard technical data (such as your browser type and IP address) for security, as is common
        for most websites.
      </p>

      <h2>How We Use It</h2>
      <ul>
        <li>To respond to your questions, ordering inquiries, and other messages.</li>
        <li>To operate, maintain, and improve the Site.</li>
        <li>To protect against fraud, spam, and abuse.</li>
      </ul>

      <h2>Sharing</h2>
      <p>
        We do not sell or rent your personal information. We may share it with trusted service providers who
        help us run the Site and our form submissions (for example, our website host), and only as needed to
        provide those services or when required by law.
      </p>

      <h2>Cookies and Visit Counts</h2>
      <p>
        We don&rsquo;t use advertising cookies. We count visits with Simply Visible, a tool that doesn&rsquo;t
        use cookies and doesn&rsquo;t record who you are. It notes things like which page was viewed, whether
        it was on a phone or a computer, and whether someone tapped to call or order. If you choose
        &ldquo;Leave me out&rdquo; in our notice, or your browser sends a Do Not Track signal, your visits
        aren&rsquo;t counted.
      </p>
      <p>
        Your browser stores two small notes for this Site: your answer to that notice, and the food list you
        build on the menu page. The list stays on your device and clears when you close the tab.
      </p>

      <h2>Other Companies We Link To</h2>
      <p>
        Online orders are placed on our register company&rsquo;s own website (Heartland), and payment happens
        there, not here. Links to Google Maps, Facebook, Yelp and Tripadvisor open those companies&rsquo;
        sites. Each has its own privacy policy.
      </p>

      <h2>Your Choices</h2>
      <p>
        You may request that we access, correct, or delete the personal information you&rsquo;ve submitted to
        us. To do so, contact us using the details below.
      </p>

      <h2>Children&rsquo;s Privacy</h2>
      <p>
        The Site is intended for a general audience and is not directed to children under 13, and we do not
        knowingly collect personal information from them.
      </p>

      <h2>Contact Us</h2>
      <p>
        Questions about this policy? Call us at <a href={company.phoneHref}>{company.phone}</a> or visit us at{' '}
        {company.addressOneLine}. You can also reach us through our <a href="/contact">contact page</a>.
      </p>
    </LegalLayout>
  )
}
