import { LegalShell } from '../../components/legal/LegalShell';
import { TERMS_BODY } from '../../lib/legal/content';
import { LegalBody } from '../../lib/legal/markdown';

export const metadata = {
  title: '이용약관 · Rally',
};

export default function TermsPage() {
  return (
    <LegalShell current="/terms" title="Rally 이용약관 (베타)">
      <LegalBody source={TERMS_BODY} />
    </LegalShell>
  );
}
