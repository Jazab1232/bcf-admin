'use client'
import { useParams } from 'next/navigation';
import AdminForm from '../page';

export default function EditUserPage() {
  const params = useParams();
  const userId = params?.id as string;

  return <AdminForm mode="edit" userId={userId} />;
}
