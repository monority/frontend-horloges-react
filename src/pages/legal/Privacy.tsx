import PageMeta from '../../components/ui/PageMeta';
import { DarkPage } from '../../components/ui/DarkPage';
import { Reveal } from '../../components/ui/Reveal';

const S = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <Reveal>
    <section className="border-b border-white/[0.06] pb-10">
      <h2 className="text-white font-semibold mb-3 text-sm tracking-wide">{title}</h2>
      <div className="text-white/50 text-sm leading-relaxed space-y-3">{children}</div>
    </section>
  </Reveal>
);

const Privacy = () => (
  <>
    <PageMeta title="Privacy Policy" noIndex />
    <div className="min-h-screen bg-[#0a0a0a]">
      <DarkPage title="Privacy Policy" subtitle="Last updated: 7 April 2026" label="Legal" maxWidth="max-w-3xl">
        <S title="1. Who We Are">
          <p>HORLOGÉ operates horloge.com. For privacy enquiries: <a href="mailto:privacy@horloge.com" className="text-white/60 hover:text-white transition-colors">privacy@horloge.com</a>.</p>
        </S>
        <S title="2. Demo Notice">
          <p><strong className="text-white/60">This site is a demonstration project.</strong> There is no backend and no real account system. The demo accounts shown on the sign-in page are hard-coded client-side fixtures; any credentials you enter are compared locally in your browser and never transmitted, stored on a server, or persisted. Orders and payments are simulated end to end.</p>
        </S>
        <S title="3. Data Stored in Your Browser">
          <p>The app stores the following in your browser's <code className="text-white/60">localStorage</code>, to make the demo usable across page reloads:</p>
          <ul className="space-y-1 pl-4">
            {['Your cart (items, sizes, colors, quantities)', 'Your demo session (user id, username, email)', 'Your favorites list'].map((i) => (
              <li key={i} className="flex items-start gap-2"><span className="text-white/50 mt-1.5 flex-shrink-0">·</span>{i}</li>
            ))}
          </ul>
          <p>This data never leaves your browser. Clearing your browser storage removes it entirely.</p>
        </S>
        <S title="4. Third-Party Services">
          <p>Product data and images are fetched from the public DummyJSON API for demonstration purposes. Fonts are loaded from Google Fonts. No analytics, advertising, or tracking services are used.</p>
        </S>
        <S title="5. Cookies">
          <p>No cookies are set. All persistence described above uses browser localStorage, not cookies.</p>
        </S>
        <S title="6. Your Rights (GDPR)">
          <p>Since no personal data is collected or transmitted, there is nothing to access, port, or erase beyond your own browser storage, which you control. For any question: <a href="mailto:privacy@horloge.com" className="text-white/60 hover:text-white transition-colors">privacy@horloge.com</a>.</p>
        </S>
        <S title="7. Contact">
          <p>HORLOGÉ — 12 Rue de la Paix, 75001 Paris, France<br />Email: <a href="mailto:privacy@horloge.com" className="text-white/60 hover:text-white transition-colors">privacy@horloge.com</a></p>
        </S>
      </DarkPage>
    </div>
  </>
);

export default Privacy;
