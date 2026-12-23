// Sign-in and account screens stay out of search results.
export const metadata = { title: "Create an Account", robots: { index: false, follow: true } };

export default function Layout({ children }) {
  return children;
}
