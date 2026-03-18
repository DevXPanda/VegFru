export default function ProfilePrivacyPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Account Privacy</h1>
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
        <p className="text-gray-600">
          We use your phone and email only for orders and delivery. We do not share your data with third parties for marketing.
        </p>
        <p className="mt-4 text-sm text-gray-500">
          To delete your account or data, contact support at support@vegfru.store.
        </p>
      </div>
    </div>
  );
}
