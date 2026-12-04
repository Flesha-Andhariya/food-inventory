
import { Link, useNavigate, useOutletContext } from "react-router-dom";
import { RiDeleteBin5Fill, RiEditFill } from "react-icons/ri";
import { GrView } from "react-icons/gr";
import DeleteFood from "./DeleteFood";

function MenuList() {
  const { foods, setFoods } = useOutletContext();
  const navigate = useNavigate();

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this food?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:3000/food/${id}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Delete failed");
      }
      setFoods((prevFoods) =>
        prevFoods.filter((item) => item.id !== id)
      );
      alert("Food Deleted Successfully!");
    } catch (error) {
      console.log("Delete Error:", error);
      alert("Something went wrong while deleting!");
    }
  };
  return (
    <section className="food-list-section">
      <h2>All Foods List</h2>
      <p className="menu-subtitle">
        Explore all your delicious food items.
      </p>
      <table className="food-list-table">
        <thead>
          <tr>
            <th>No.</th>
            <th>Name</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {foods.map((item, index) => (
            <tr key={item.id}>
              <td>{index + 1}</td>
              <td>{item.name}</td>
              <td>₹{item.price}</td>
              <td>{item.quantity}</td>

              <td className="action-buttons">
                <Link to={`/food/${item.id}`} title="View">
                  <GrView />
                </Link>

                <button
                  type="button"
                  title="Edit"
                  onClick={() => navigate(`/edit/${item.id}`)}
                >
                  <RiEditFill />
                </button>

                <DeleteFood id={item.id} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default MenuList;
