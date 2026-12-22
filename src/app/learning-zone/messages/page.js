"use client";
import MessageThread from '../../components/messaging/MessageThread';
import { useChild } from '../../providers/ChildProvider';

export default function ChildMessagesPage() {
  const { childUser } = useChild();
  return (
    <div className="max-w-xl mx-auto pt-14">
      <h1 className="text-2xl font-black text-slate-800 mb-4 text-center">Messages from home 💌</h1>
      <MessageThread parentUid={childUser.parentUid} childId={childUser.id} as="child" otherName="your grown-up" />
    </div>
  );
}
