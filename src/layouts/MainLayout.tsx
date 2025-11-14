import { Outlet } from "react-router-dom";

export default function MainLayout() {
  return (
    <div className="min-h-screen">
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md"></header>
      <main className="pt-24">
        <Outlet />
      </main>
    </div>
  );
}
