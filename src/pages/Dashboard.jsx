import Navbar from "../components/Navbar";

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("registeredUser"));

  return (
    <>
      <Navbar />

      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">
          Welcome, {user?.name}
        </h1>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-blue-100 p-6 rounded shadow">
            <h2 className="text-lg font-semibold">Products</h2>
            <p>Browse available products.</p>
          </div>

          <div className="bg-green-100 p-6 rounded shadow">
            <h2 className="text-lg font-semibold">Cart</h2>
            <p>Manage your cart items.</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Dashboard;