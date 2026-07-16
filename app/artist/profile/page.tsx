import DashboardLayout from "@/components/dashboard/DashboardLayout";
import ArtistProfileForm from "@/components/artist/ArtistProfileForm";

import { getCategories } from "@/lib/services/artist";

export default async function ArtistProfilePage() {
  const categories = await getCategories();

  return (
    <DashboardLayout
      title="Artist Profile"
      subtitle="Complete your artist profile"
    >
      <div className="max-w-5xl mx-auto">

        <div className="bg-white rounded-3xl shadow-lg border p-8">

          <div className="mb-8">
            <h1 className="text-3xl font-bold">
              Artist Profile
            </h1>

            <p className="text-gray-500 mt-2">
              Complete your profile to start receiving bookings.
            </p>
          </div>

          <ArtistProfileForm
            categories={categories}
          />

        </div>

      </div>
    </DashboardLayout>
  );
}