// Sign-in and account screens stay out of search results.
export const metadata = { title: "Account Status", robots: { index: false, follow: true } };

export default function Layout({ children }) {
  return children;
}
