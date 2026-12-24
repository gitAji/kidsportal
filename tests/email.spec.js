import { test, expect } from './fixtures';
import { renderEmail, CONTACT } from '../src/lib/emailTemplate';

test('an email has the logo on top and the contact details underneath', () => {
    const { html, text } = renderEmail({ title: 'Welcome to WonderPupil', text: 'Thanks for signing up.\n\nAdd a learner to get started.' });
    expect(html.indexOf('cid:wonderpupil-logo')).toBeLessThan(html.indexOf('Thanks for signing up.'));
    expect(html.lastIndexOf(CONTACT.support)).toBeGreaterThan(html.indexOf('Add a learner'));
    expect(text).toContain(CONTACT.privacy);
    expect(html).toContain('Go to WonderPupil');
});

test('words people typed cannot put markup into an email', () => {
    const { html } = renderEmail({ title: 'New <ticket>', text: '<a href="https://evil.example">click</a>' });
    expect(html).not.toContain('<a href="https://evil.example"');
    expect(html).toContain('&lt;a href=&quot;https://evil.example&quot;&gt;');
    expect(html).toContain('New &lt;ticket&gt;');
});

test('a sign-in code email shows the code and no button', () => {
    const { html } = renderEmail({ title: 'Your sign-in code', text: 'It works for 10 minutes.', code: '042137', action: null });
    expect(html).toContain('042137');
    expect(html).not.toContain('Go to WonderPupil');
});
