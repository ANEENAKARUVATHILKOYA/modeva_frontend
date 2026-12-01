import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { getProducts } from "../redux/slices/productSlice";
import Hero from "../components/Hero/Hero";
import NewArrivals from "../components/NewArrivals/NewArrivals";
import TopSelling from "../components/TopSelling/TopSelling";
import BrowseByDressStyle from "../components/BrowseByDressStyle/BrowseByDressStyle";
import CustomerReviews from "../components/CustomerReviews/CustomerReviews";
function Home() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getProducts());
  }, [dispatch]);

  return (
    <main>
      <Hero />
      <NewArrivals />
      <TopSelling />
      <BrowseByDressStyle />
      <CustomerReviews />
    </main>
  );
}

export default Home;
