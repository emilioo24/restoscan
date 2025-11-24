// MENU HOME PAGE

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Menu from "@/components/Menu";
import Notifications from "@/components/Notifications";
import { createClient } from "@/lib/supabase/server";

export default async () => {
  const supabase = await createClient();

  const { data: food, error } = await supabase
    .from("Menu")
    .select()
    .eq("visibility", "available");

  if (error) {
    console.error("Error fetching menu:", error);
    return (
      <div className="default">
        <Header />
        <div className="p-4">Error cargando el menú</div>
        <Footer />
      </div>
    );
  }

  if (!food || food.length === 0) {
    return (
      <div className="default">
        <Header />
        <div className="p-4">No hay items en el menú</div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="default">
      <Notifications />
      <Header />
      <Menu food={food} />
      <Footer />
    </div>
  );
};
