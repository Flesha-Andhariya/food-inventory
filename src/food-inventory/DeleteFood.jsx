
import { useOutletContext } from "react-router-dom";
import { RiDeleteBin5Fill } from "react-icons/ri";

function DeleteFood({ id }) {
  const { setFoods } = useOutletContext();

  const handleDelete = async () => {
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
    <button
      type="button"
      title="Delete"
      onClick={handleDelete}
    >
      <RiDeleteBin5Fill />
    </button>
  );
}

export default DeleteFood;
