import { useState, useEffect, useContext } from "react";
import { ToastContext } from "../context/ToastContext";

export const useWishlist = () => {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useContext(ToastContext);

  const fetchWishlist = async (options = {}) => {
    const token = localStorage.getItem("userToken");
    if (!token) {
      if (!options.signal || !options.signal.aborted) setLoading(false);
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/users/wishlist", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        signal: options.signal,
      });

      if (response.ok) {
        const data = await response.json();
        if (!options.signal || !options.signal.aborted) setWishlist(data);
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error("Error fetching wishlist:", error);
      }
    } finally {
      if (!options.signal || !options.signal.aborted) setLoading(false);
    }
  };

  const addToWishlist = async (product) => {
    const token = localStorage.getItem("userToken");

    if (!token) {
      showToast("Please login to add items to wishlist", "error");
      return false;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/users/wishlist/${product._id}`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (response.ok) {
        const updatedWishlist = await response.json();
        setWishlist(updatedWishlist);
        showToast(`${product.name} added to wishlist`, "success");
        return true;
      }
    } catch (error) {
      console.error("Error adding to wishlist:", error);
      showToast("Failed to add to wishlist", "error");
    }
    return false;
  };

  const removeFromWishlist = async (productId, productName) => {
    const token = localStorage.getItem("userToken");

    try {
      const response = await fetch(
        `http://localhost:5000/api/users/wishlist/${productId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (response.ok) {
        const updatedWishlist = await response.json();
        setWishlist(updatedWishlist);
        showToast(`${productName || "Item"} removed from wishlist`, "success");
        return true;
      }
    } catch (error) {
      console.error("Error removing from wishlist:", error);
      showToast("Failed to remove from wishlist", "error");
    }
    return false;
  };

  const isInWishlist = (productId) => {
    return wishlist.some((item) => item._id === productId);
  };

  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      await fetchWishlist({ signal: controller.signal });
    };

    fetchData();

    return () => controller.abort();
  }, []);

  return {
    wishlist,
    loading,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    fetchWishlist,
  };
};
