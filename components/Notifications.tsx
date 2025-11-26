"use client";
import { useNotification } from "@/lib/store/useNotification";

export default () => {
  const { message, isError } = useNotification((state) => state.notification);

  const color = isError ? "bg-red-600" : "bg-green-600";

  return message ? (
    <div
      className={`fixed ${color} z-50 right-4 top-4 p-2 rounded-xl border-2 border-white max-w-[250px] text-center`}
    >
      {message}
    </div>
  ) : (
    <></>
  );
};
