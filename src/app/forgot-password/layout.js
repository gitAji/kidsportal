// Sign-in and account screens stay out of search results.
export const metadata = { title: "Reset Password", robots: { index: false, follow: true } };

export default function Layout({ children }) {
  return children;
}
