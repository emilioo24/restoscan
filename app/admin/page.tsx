// LOGIN AND ADMIN PANEL PAGE

"use client";
import AdminLeftHeader from "@/components/AdminLeftHeader";
import AdminTopHeader from "@/components/AdminTopHeader";
import Notifications from "@/components/Notifications";

export default () => {
  return (
    <>
      <Notifications />
      <AdminTopHeader />
      <div className="flex justify-between">
        <div>
          <AdminLeftHeader />
        </div>
        <div className="m-2 w-full">
          <h1 className="p-2 text-xl text-center">Admin</h1>
        </div>
      </div>
    </>
  );
};
