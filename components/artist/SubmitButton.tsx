"use client";

type Props = {
  loading: boolean;
};

export default function SubmitButton({
  loading,
}: Props) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="bg-black text-white px-6 py-3 rounded-lg disabled:opacity-50"
    >
      {loading ? "Saving..." : "Save Profile"}
    </button>
  );
}