import { redirect } from 'next/navigation';

// Usernames and passwords are changed from "Manage" on the dashboard.
export default function ChildSettingsPage() {
  redirect('/dashboard');
}
