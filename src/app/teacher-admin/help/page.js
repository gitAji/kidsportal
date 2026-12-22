"use client";
import SupportCenter from '../../components/support/SupportCenter';
import { useTeacher } from '@/context/TeacherContext';

export default function TeacherHelpPage() {
    const { teacherProfile } = useTeacher();
    return (
        <div className="max-w-4xl mx-auto p-4 md:p-8 pt-20 md:pt-8 space-y-4">
            <h1 className="text-2xl font-black text-slate-900">Help &amp; Messages</h1>
            <p className="text-lg text-slate-600">Ask the WonderPupil team anything. Their answers appear here and also come by email.</p>
            <SupportCenter defaultName={teacherProfile?.fullName || teacherProfile?.name || ''} />
        </div>
    );
}
