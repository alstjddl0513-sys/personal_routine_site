import { LegalShell } from '../../components/legal/LegalShell';
import { PRIVACY_BODY, PRIVACY_INTRO } from '../../lib/legal/content';
import { LegalBody } from '../../lib/legal/markdown';

export const metadata = {
  title: '개인정보처리방침 · Rally',
};

export default function PrivacyPage() {
  return (
    <LegalShell current="/privacy" title="Rally 개인정보처리방침">
      <p className="mb-6">{PRIVACY_INTRO}</p>
      <LegalBody source={PRIVACY_BODY} />
    </LegalShell>
  );
}
