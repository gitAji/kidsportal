// Sign-in and account screens stay out of search results.
export const metadata = { title: "Sign In", robots: { index: false, follow: true } };

export default function Layout({ children }) {
  return children;
}
